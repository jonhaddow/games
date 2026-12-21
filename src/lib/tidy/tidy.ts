import { seeded } from '#lib/random.ts';

export const ROOM_W = 860;
export const ROOM_H = 500;
export const TRAY_SIZE = 5;
export const ACTIVE_BASKETS = 3;
export const UNDOS_PER_ROUND = 1;
export const HINTS_PER_ROUND = 1;

export type Category = 'sock' | 'mug' | 'book' | 'toy' | 'snack' | 'plant' | 'shirt' | 'brush';

export type RoomTheme = 'bedroom' | 'kitchen' | 'desk' | 'living' | 'playroom';

export type CategoryMeta = {
	key: Category;
	label: string;
	colour: string;
	tint: string;
	dark: string;
};

export const CATEGORIES: Record<Category, CategoryMeta> = {
	sock: { key: 'sock', label: 'Socks', colour: '#ef6c7b', tint: '#ffe3e7', dark: '#9e3342' },
	mug: { key: 'mug', label: 'Mugs', colour: '#2fa69e', tint: '#dcf6f3', dark: '#18635e' },
	book: { key: 'book', label: 'Books', colour: '#5572c6', tint: '#e4eaff', dark: '#2c3f7a' },
	toy: { key: 'toy', label: 'Toys', colour: '#eab32e', tint: '#fff5d4', dark: '#8c6409' },
	snack: { key: 'snack', label: 'Snacks', colour: '#ec7c32', tint: '#ffebd9', dark: '#944411' },
	plant: { key: 'plant', label: 'Plants', colour: '#4ea358', tint: '#e1f5e3', dark: '#26612d' },
	shirt: { key: 'shirt', label: 'Clothes', colour: '#3fa2d6', tint: '#dff2fc', dark: '#1b5f85' },
	brush: { key: 'brush', label: 'Care', colour: '#9b6ad6', tint: '#f1e7fc', dark: '#5b318f' }
};

export const ALL_CATEGORIES: Category[] = [
	'sock',
	'mug',
	'book',
	'toy',
	'snack',
	'plant',
	'shirt',
	'brush'
];

export const THEMES: RoomTheme[] = ['bedroom', 'kitchen', 'desk', 'living', 'playroom'];

export const THEME_LABELS: Record<RoomTheme, string> = {
	bedroom: 'Bedroom',
	kitchen: 'Kitchen',
	desk: 'Study',
	living: 'Living Room',
	playroom: 'Playroom'
};

export type RoomItem = {
	id: number;
	category: Category;
	variant: 0 | 1 | 2;
	x: number;
	y: number;
	r: number;
	rot: number;
	z: number;
	picked: boolean;
};

export type Basket = {
	id: number;
	category: Category;
	need: number;
	got: number;
};

export type Status = 'playing' | 'won' | 'lost';

export type Snapshot = {
	items: { id: number; picked: boolean }[];
	baskets: Basket[];
	queue: Basket[];
	tray: number[];
	moves: number;
	status: Status;
};

export type GameState = {
	level: number;
	theme: RoomTheme;
	items: RoomItem[];
	baskets: Basket[];
	queue: Basket[];
	tray: number[]; // item IDs currently in holding tray
	undosLeft: number;
	hintsLeft: number;
	hintItemId: number | null;
	undoSnapshot: Snapshot | null;
	moves: number;
	status: Status;
};

export type PickOutcome =
	| { kind: 'blocked'; itemId: number }
	| { kind: 'missing' }
	| { kind: 'inactive' }
	| {
			kind: 'basket';
			itemId: number;
			basketId: number;
			completedBaskets: number[];
			autoDrained: { itemId: number; basketId: number }[];
			won: boolean;
	  }
	| { kind: 'tray'; itemId: number; trayIndex: number; lost: boolean };

export type LevelShape = {
	theme: RoomTheme;
	categoryCount: number;
	basketsTotal: number;
	perBasket: number;
	clusters: number;
};

export function levelShape(level: number): LevelShape {
	const lv = Math.max(1, Math.floor(level));
	const theme = THEMES[(lv - 1) % THEMES.length];
	// 10x messier rooms: level 1 starts at 120 items (40 baskets of 3), scaling up gently.
	const basketsTotal = Math.min(70, 40 + (lv - 1) * 5);
	const clusters = Math.min(18, 14 + Math.floor((lv - 1) / 2));
	return { theme, categoryCount: ALL_CATEGORIES.length, basketsTotal, perBasket: 3, clusters };
}

/** Whether two items overlap enough for the upper one to block the lower one. */
export function itemsOverlap(a: RoomItem, b: RoomItem): boolean {
	const dx = a.x - b.x;
	const dy = a.y - b.y;
	const dist = Math.hypot(dx, dy);
	return dist < (a.r + b.r) * 0.54;
}

/** IDs of all unpicked items that are currently blocked by a higher unpicked item. */
export function blockedIds(items: RoomItem[]): Set<number> {
	const blocked = new Set<number>();
	const remaining = items.filter((i) => !i.picked);
	for (let i = 0; i < remaining.length; i++) {
		const lower = remaining[i];
		for (let j = 0; j < remaining.length; j++) {
			const upper = remaining[j];
			if (upper.z > lower.z && itemsOverlap(lower, upper)) {
				blocked.add(lower.id);
				break;
			}
		}
	}
	return blocked;
}

/** True if the item is still in the room and nothing higher covers it. */
export function isExposed(items: RoomItem[], itemId: number): boolean {
	const target = items.find((i) => i.id === itemId && !i.picked);
	if (!target) return false;
	return !items.some((other) => !other.picked && other.z > target.z && itemsOverlap(target, other));
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
	const copy = [...arr];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

/** Build a deterministic, solvable cluttered room for a level. */
export function levelFor(level: number): GameState {
	const lv = Math.max(1, Math.floor(level));
	const shape = levelShape(lv);
	const rand = seeded(lv * 7919 + 1337);

	const chosenCategories = shuffle(ALL_CATEGORIES, rand).slice(0, shape.categoryCount);

	// Build basket specs: multiple baskets of 3 spread evenly across all categories.
	const basketSpecs: { category: Category; need: number }[] = [];
	for (let i = 0; i < shape.basketsTotal; i++) {
		basketSpecs.push({
			category: chosenCategories[i % chosenCategories.length],
			need: shape.perBasket
		});
	}

	// Build item pool matching the exact basket quotas.
	const rawItems: { category: Category; variant: 0 | 1 | 2 }[] = [];
	for (const spec of basketSpecs) {
		for (let k = 0; k < spec.need; k++) {
			rawItems.push({ category: spec.category, variant: (k % 3) as 0 | 1 | 2 });
		}
	}
	const shuffledItems = shuffle(rawItems, rand);

	// Spread piles across the whole panoramic room (two staggered rows + jitter) so it feels genuinely messy.
	const marginX = 68;
	const usableW = ROOM_W - marginX * 2;
	const clusterCenters: { x: number; y: number }[] = [];
	for (let c = 0; c < shape.clusters; c++) {
		const frac = shape.clusters === 1 ? 0.5 : c / (shape.clusters - 1);
		const row = c % 3;
		const baseY = row === 0 ? 185 : row === 1 ? 305 : 410;
		const jitterX = (rand() - 0.5) * 46;
		const jitterY = (rand() - 0.5) * 52;
		clusterCenters.push({
			x: Math.max(marginX, Math.min(ROOM_W - marginX, marginX + frac * usableW + jitterX)),
			y: Math.max(120, Math.min(ROOM_H - 58, baseY + jitterY))
		});
	}

	// Place items in dense overlapping piles with varied tilt across the room.
	const items: RoomItem[] = shuffledItems.map((entry, idx) => {
		const center = clusterCenters[idx % clusterCenters.length];
		const angle = rand() * Math.PI * 2;
		const spread = (idx < shape.clusters ? 20 : 68) * Math.sqrt(rand());
		const r = 30;
		const x = Math.round(Math.max(46, Math.min(ROOM_W - 46, center.x + Math.cos(angle) * spread)));
		const y = Math.round(Math.max(96, Math.min(ROOM_H - 46, center.y + Math.sin(angle) * spread)));
		const rot = Math.round((rand() - 0.5) * 68);
		return {
			id: idx + 1,
			category: entry.category,
			variant: entry.variant,
			x,
			y,
			r,
			rot,
			z: idx + 1,
			picked: false
		};
	});

	// Order the first 3 active baskets to be distinct categories with the most exposed items at start,
	// then shuffle the remaining baskets so the queue stays varied and lively.
	const blocked = blockedIds(items);
	const exposedCounts = new Map<Category, number>();
	for (const item of items) {
		if (!blocked.has(item.id)) {
			exposedCounts.set(item.category, (exposedCounts.get(item.category) ?? 0) + 1);
		}
	}
	const sortedCats = [...chosenCategories].sort(
		(a, b) => (exposedCounts.get(b) ?? 0) - (exposedCounts.get(a) ?? 0)
	);
	const openingCats = new Set(sortedCats.slice(0, ACTIVE_BASKETS));
	const opening: { category: Category; need: number }[] = [];
	const rest: { category: Category; need: number }[] = [];
	for (const spec of basketSpecs) {
		if (openingCats.has(spec.category) && !opening.some((o) => o.category === spec.category)) {
			opening.push(spec);
		} else {
			rest.push(spec);
		}
	}
	const orderedSpecs = [...opening, ...shuffle(rest, rand)];

	const allBaskets: Basket[] = orderedSpecs.map((spec, idx) => ({
		id: idx + 1,
		category: spec.category,
		need: spec.need,
		got: 0
	}));

	return {
		level: lv,
		theme: shape.theme,
		items,
		baskets: allBaskets.slice(0, ACTIVE_BASKETS),
		queue: allBaskets.slice(ACTIVE_BASKETS),
		tray: [],
		undosLeft: UNDOS_PER_ROUND,
		hintsLeft: HINTS_PER_ROUND,
		hintItemId: null,
		undoSnapshot: null,
		moves: 0,
		status: 'playing'
	};
}

function makeSnapshot(state: GameState): Snapshot {
	return {
		items: state.items.map((i) => ({ id: i.id, picked: i.picked })),
		baskets: state.baskets.map((b) => ({ ...b })),
		queue: state.queue.map((b) => ({ ...b })),
		tray: [...state.tray],
		moves: state.moves,
		status: state.status
	};
}

/** True when all baskets are finished and every item is cleared. */
export function isWon(state: GameState): boolean {
	return state.baskets.length === 0 && state.queue.length === 0 && state.tray.length === 0;
}

/** True when the tray is full and no exposed item matches any active basket. */
export function isStuck(state: GameState): boolean {
	if (state.tray.length < TRAY_SIZE) return false;
	const activeCats = new Set(state.baskets.map((b) => b.category));
	const blocked = blockedIds(state.items);
	return !state.items.some((i) => !i.picked && !blocked.has(i.id) && activeCats.has(i.category));
}

function refillAndDrain(
	state: GameState,
	completedBaskets: number[],
	autoDrained: { itemId: number; basketId: number }[]
): void {
	let changed = true;
	while (changed) {
		changed = false;

		// Replace completed baskets from queue.
		for (let i = state.baskets.length - 1; i >= 0; i--) {
			const b = state.baskets[i];
			if (b.got >= b.need) {
				completedBaskets.push(b.id);
				if (state.queue.length > 0) {
					state.baskets[i] = state.queue.shift()!;
				} else {
					state.baskets.splice(i, 1);
				}
				changed = true;
			}
		}

		// Auto-drain any tray item that matches an active basket.
		for (let t = state.tray.length - 1; t >= 0; t--) {
			const itemId = state.tray[t];
			const item = state.items.find((it) => it.id === itemId);
			if (!item) continue;
			const basket = state.baskets.find((b) => b.category === item.category && b.got < b.need);
			if (basket) {
				state.tray.splice(t, 1);
				basket.got += 1;
				autoDrained.push({ itemId, basketId: basket.id });
				changed = true;
			}
		}
	}
}

/** Attempt to pick up an item from the room. Mutates state in place. */
export function pickItem(state: GameState, itemId: number): PickOutcome {
	if (state.status !== 'playing') return { kind: 'inactive' };
	const item = state.items.find((i) => i.id === itemId && !i.picked);
	if (!item) return { kind: 'missing' };
	if (!isExposed(state.items, itemId)) return { kind: 'blocked', itemId };

	state.undoSnapshot = makeSnapshot(state);
	state.hintItemId = null;
	item.picked = true;
	state.moves += 1;

	const basket = state.baskets.find((b) => b.category === item.category && b.got < b.need);
	if (basket) {
		basket.got += 1;
		const completedBaskets: number[] = [];
		const autoDrained: { itemId: number; basketId: number }[] = [];
		refillAndDrain(state, completedBaskets, autoDrained);
		const won = isWon(state);
		if (won) state.status = 'won';
		return { kind: 'basket', itemId, basketId: basket.id, completedBaskets, autoDrained, won };
	}

	const trayIndex = state.tray.length;
	state.tray.push(item.id);
	const lost = isStuck(state);
	if (lost) state.status = 'lost';
	return { kind: 'tray', itemId, trayIndex, lost };
}

/** Undo the most recent move (1 allowed per round). Returns true if undone. */
export function useUndo(state: GameState): boolean {
	if (state.undosLeft <= 0 || !state.undoSnapshot) return false;
	const snap = state.undoSnapshot;
	for (const s of snap.items) {
		const item = state.items.find((i) => i.id === s.id);
		if (item) item.picked = s.picked;
	}
	state.baskets = snap.baskets.map((b) => ({ ...b }));
	state.queue = snap.queue.map((b) => ({ ...b }));
	state.tray = [...snap.tray];
	state.moves = snap.moves;
	state.status = snap.status;
	state.undoSnapshot = null;
	state.hintItemId = null;
	state.undosLeft -= 1;
	return true;
}

/** Pick the most helpful uncovered item to highlight as a hint (1 per round). */
export function findHint(state: GameState): number | null {
	const blocked = blockedIds(state.items);
	const exposed = state.items.filter((i) => !i.picked && !blocked.has(i.id));
	if (exposed.length === 0) return null;

	const activeCats = new Set(state.baskets.map((b) => b.category));

	const scoreItem = (item: RoomItem): number => {
		let score = activeCats.has(item.category) ? 100 : 0;
		// Bonus for uncovering buried active-basket items underneath.
		for (const other of state.items) {
			if (!other.picked && other.z < item.z && itemsOverlap(other, item)) {
				score += activeCats.has(other.category) ? 20 : 4;
			}
		}
		return score;
	};

	let best = exposed[0];
	let bestScore = scoreItem(best);
	for (let i = 1; i < exposed.length; i++) {
		const s = scoreItem(exposed[i]);
		if (s > bestScore || (s === bestScore && exposed[i].z > best.z)) {
			best = exposed[i];
			bestScore = s;
		}
	}
	return best.id;
}

/** Use the round's single hint. Returns the highlighted item ID, or null if unavailable. */
export function useHint(state: GameState): number | null {
	if (state.status !== 'playing' || state.hintsLeft <= 0) return null;
	const id = findHint(state);
	if (id === null) return null;
	state.hintsLeft -= 1;
	state.hintItemId = id;
	return id;
}

/** Progress summary for the HUD. */
export function progress(state: GameState): { cleared: number; total: number } {
	const total = state.items.length;
	const cleared = total - state.items.filter((i) => !i.picked).length - state.tray.length;
	return { cleared, total };
}
