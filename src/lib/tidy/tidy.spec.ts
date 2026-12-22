import { describe, expect, it } from 'vitest';
import {
	ACTIVE_BASKETS,
	ALL_CATEGORIES,
	HINTS_PER_ROUND,
	TOTAL_UNIQUE_ITEMS,
	TRAY_SIZE,
	UNDOS_PER_ROUND,
	VARIANTS_PER_CATEGORY,
	blockedIds,
	coverDepths,
	findHint,
	isExposed,
	levelFor,
	pickItem,
	progress,
	useHint,
	useUndo
} from './tidy.ts';

describe('levelFor', () => {
	it('builds deterministic rooms with matching item and basket quotas', () => {
		const a = levelFor(1);
		const b = levelFor(1);
		expect(a).toEqual(b);
		expect(ALL_CATEGORIES.length).toBe(14);
		expect(VARIANTS_PER_CATEGORY).toBe(6);
		expect(TOTAL_UNIQUE_ITEMS).toBe(84);
		expect(a.items.length).toBe(140);
		expect(a.baskets.length).toBe(ACTIVE_BASKETS);
		expect(a.undosLeft).toBe(UNDOS_PER_ROUND);
		expect(a.hintsLeft).toBe(HINTS_PER_ROUND);

		const allBaskets = [...a.baskets, ...a.queue];
		const neededByCat = new Map<string, number>();
		for (const basket of allBaskets) {
			neededByCat.set(basket.category, (neededByCat.get(basket.category) ?? 0) + basket.need);
		}
		for (const [cat, need] of neededByCat) {
			const matching = a.items.filter((i) => i.category === cat);
			expect(matching.length).toBe(need);
		}
	});

	it('uses distinct item variants across each category in fuller rooms', () => {
		const s = levelFor(1);
		const uniqueSprites = new Set(s.items.map((i) => `${i.category}:${i.variant}`));
		expect(uniqueSprites.size).toBeGreaterThanOrEqual(48);

		const deep = levelFor(9);
		const deepCats = new Set(deep.items.map((i) => i.category));
		expect(deepCats.size).toBe(ALL_CATEGORIES.length);
		const deepSprites = new Set(deep.items.map((i) => `${i.category}:${i.variant}`));
		expect(deepSprites.size).toBe(TOTAL_UNIQUE_ITEMS);
	});

	it('cycles room themes across levels', () => {
		const themes = [1, 2, 3, 4, 5, 6].map((lv) => levelFor(lv).theme);
		expect(new Set(themes.slice(0, 5)).size).toBe(5);
		expect(themes[5]).toBe(themes[0]);
	});

	it('starts with at least one exposed item matching an active basket', () => {
		for (let lv = 1; lv <= 10; lv++) {
			const s = levelFor(lv);
			const active = new Set(s.baskets.map((b) => b.category));
			const blocked = blockedIds(s.items);
			const playable = s.items.some((i) => !blocked.has(i.id) && active.has(i.category));
			expect(playable).toBe(true);
		}
	});

	it('keeps items anchored on room surfaces with reasonable stacking depth', () => {
		for (let lv = 1; lv <= 9; lv++) {
			const s = levelFor(lv);
			const depths = coverDepths(s.items);
			const blocked = blockedIds(s.items);
			expect(depths.size).toBe(blocked.size);
			expect(Math.max(0, ...depths.values())).toBeLessThanOrEqual(10);
			for (const item of s.items) {
				expect(item.y).toBeGreaterThanOrEqual(114);
			}
		}
	});
});

describe('pickItem, baskets, and tray', () => {
	it('blocks picking an item covered by a higher item', () => {
		const s = levelFor(1);
		const blocked = blockedIds(s.items);
		const covered = s.items.find((i) => blocked.has(i.id));
		expect(covered).toBeDefined();
		expect(isExposed(s.items, covered!.id)).toBe(false);
		expect(pickItem(s, covered!.id).kind).toBe('blocked');
		expect(s.moves).toBe(0);
	});

	it('sends matching items directly to active basket and unmatched items to tray', () => {
		const s = levelFor(1);
		const active = new Set(s.baskets.map((b) => b.category));
		const blocked = blockedIds(s.items);
		const match = s.items.find((i) => !blocked.has(i.id) && active.has(i.category))!;
		const res = pickItem(s, match.id);
		expect(res.kind).toBe('basket');
		expect(s.tray.length).toBe(0);
		expect(progress(s).cleared).toBe(1);
	});

	it('auto-drains waiting tray items when their basket rotates in', () => {
		const s = levelFor(2);
		const queuedBasket = s.queue[0];
		// Place one item of the queued category directly into the tray as if picked earlier.
		const queuedItem = s.items.find((i) => i.category === queuedBasket.category)!;
		queuedItem.picked = true;
		s.tray.push(queuedItem.id);

		// Complete the first active basket so the queued basket rotates in.
		const firstBasket = s.baskets[0];
		firstBasket.got = firstBasket.need - 1;
		const lastItem = s.items.find((i) => i.category === firstBasket.category && !i.picked)!;
		// Lift lastItem above everything so it is guaranteed exposed.
		lastItem.z = 999;

		const res = pickItem(s, lastItem.id);
		expect(res.kind).toBe('basket');
		if (res.kind === 'basket') {
			expect(res.completedBaskets).toContain(firstBasket.id);
			expect(res.autoDrained.some((d) => d.itemId === queuedItem.id)).toBe(true);
		}
		expect(s.tray).not.toContain(queuedItem.id);
	});

	it('loses when tray fills to TRAY_SIZE and no exposed item matches active baskets', () => {
		const s = levelFor(1);
		// Keep only items that are non-matching exposed, fill tray to TRAY_SIZE - 1.
		const active = new Set(s.baskets.map((b) => b.category));
		const inactiveCat = s.queue.find((b) => !active.has(b.category))!.category;
		const inactiveItems = s.items.filter((i) => i.category === inactiveCat);

		// Put all active items picked so none match, leaving inactive items to overflow.
		for (const item of s.items) {
			if (active.has(item.category)) item.picked = true;
		}
		// Add filler IDs to tray to reach TRAY_SIZE - 1.
		const filler = s.items.filter((i) => i.picked).slice(0, TRAY_SIZE - 1);
		s.tray = filler.map((i) => i.id);

		const last = inactiveItems[0];
		last.z = 999;
		const res = pickItem(s, last.id);
		expect(res.kind).toBe('tray');
		if (res.kind === 'tray') expect(res.lost).toBe(true);
		expect(s.status).toBe('lost');
	});
});

describe('undo and hint', () => {
	it('allows UNDOS_PER_ROUND undos per round and restores state', () => {
		const s = levelFor(1);
		for (let u = 0; u < UNDOS_PER_ROUND; u++) {
			const hint = findHint(s)!;
			pickItem(s, hint);
			expect(s.moves).toBe(1);
			expect(useUndo(s)).toBe(true);
			expect(s.moves).toBe(0);
			expect(s.undosLeft).toBe(UNDOS_PER_ROUND - u - 1);
			expect(s.items.find((i) => i.id === hint)!.picked).toBe(false);
		}
		const extra = findHint(s)!;
		pickItem(s, extra);
		expect(useUndo(s)).toBe(false);
	});

	it('allows HINTS_PER_ROUND hints per round without burning a hint while one is active', () => {
		const s = levelFor(1);
		const active = new Set(s.baskets.map((b) => b.category));
		for (let h = 0; h < HINTS_PER_ROUND; h++) {
			const id = useHint(s);
			expect(id).not.toBeNull();
			const item = s.items.find((i) => i.id === id)!;
			expect(active.has(item.category)).toBe(true);
			expect(s.hintsLeft).toBe(HINTS_PER_ROUND - h - 1);
			expect(s.hintItemId).toBe(id);
			// Calling useHint again before picking does not burn another hint.
			expect(useHint(s)).toBeNull();
			expect(s.hintsLeft).toBe(HINTS_PER_ROUND - h - 1);
			pickItem(s, id!);
		}
		expect(useHint(s)).toBeNull();
	});
});
