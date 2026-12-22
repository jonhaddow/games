import { seeded } from '#lib/random.ts';

export const ROOM_W = 860;
export const ROOM_H = 500;
export const TRAY_SIZE = 5;
export const ACTIVE_BASKETS = 3;
export const UNDOS_PER_ROUND = 1;
export const HINTS_PER_ROUND = 1;

export const VARIANTS_PER_CATEGORY = 6;

export type ItemVariant = 0 | 1 | 2 | 3 | 4 | 5;

export type Category =
	| 'sock'
	| 'mug'
	| 'book'
	| 'toy'
	| 'snack'
	| 'plant'
	| 'shirt'
	| 'brush'
	| 'shoe'
	| 'craft'
	| 'tech'
	| 'dish'
	| 'music'
	| 'cozy';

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
	mug: { key: 'mug', label: 'Mugs', colour: '#26a69a', tint: '#dcf6f3', dark: '#18635e' },
	book: { key: 'book', label: 'Books', colour: '#4e6bc9', tint: '#e4eaff', dark: '#2c3f7a' },
	toy: { key: 'toy', label: 'Toys', colour: '#eab32e', tint: '#fff5d4', dark: '#8c6409' },
	snack: { key: 'snack', label: 'Snacks', colour: '#f08024', tint: '#ffebd9', dark: '#944411' },
	plant: { key: 'plant', label: 'Plants', colour: '#3fa352', tint: '#e1f5e3', dark: '#26612d' },
	shirt: { key: 'shirt', label: 'Clothes', colour: '#2e9bd6', tint: '#dff2fc', dark: '#1b5f85' },
	brush: { key: 'brush', label: 'Care', colour: '#9b62d6', tint: '#f1e7fc', dark: '#5b318f' },
	shoe: { key: 'shoe', label: 'Shoes', colour: '#9e603b', tint: '#f7e6da', dark: '#663a1f' },
	craft: { key: 'craft', label: 'Crafts', colour: '#df4e9a', tint: '#fde4f0', dark: '#8c2257' },
	tech: { key: 'tech', label: 'Tech', colour: '#4b6378', tint: '#e3edf5', dark: '#273847' },
	dish: { key: 'dish', label: 'Dishes', colour: '#cf3f3f', tint: '#fde5e4', dark: '#822323' },
	music: { key: 'music', label: 'Music', colour: '#76942a', tint: '#eff4dc', dark: '#465915' },
	cozy: { key: 'cozy', label: 'Cozy', colour: '#b36a88', tint: '#f7e8ef', dark: '#6e3a50' }
};

export const ALL_CATEGORIES: Category[] = [
	'sock',
	'mug',
	'book',
	'toy',
	'snack',
	'plant',
	'shirt',
	'brush',
	'shoe',
	'craft',
	'tech',
	'dish',
	'music',
	'cozy'
];

export const TOTAL_UNIQUE_ITEMS = ALL_CATEGORIES.length * VARIANTS_PER_CATEGORY;

/** Categories that naturally belong in each room, blended with surprise clutter. */
const THEME_CATEGORIES: Record<RoomTheme, Category[]> = {
	bedroom: ['sock', 'shirt', 'cozy', 'book', 'brush', 'shoe'],
	kitchen: ['dish', 'mug', 'snack', 'plant', 'cozy', 'craft'],
	desk: ['book', 'tech', 'craft', 'mug', 'plant', 'music'],
	living: ['cozy', 'book', 'music', 'plant', 'mug', 'dish'],
	playroom: ['toy', 'craft', 'music', 'shoe', 'sock', 'snack']
};

export const THEMES: RoomTheme[] = ['bedroom', 'kitchen', 'desk', 'living', 'playroom'];

export const THEME_LABELS: Record<RoomTheme, string> = {
	bedroom: 'Bedroom',
	kitchen: 'Kitchen',
	desk: 'Study',
	living: 'Living Room',
	playroom: 'Playroom'
};

type Surface = {
	cx: number;
	cy: number;
	rx: number;
	ry: number;
	weight: number;
};

/** Physical surfaces in each room backdrop (860 × 500) where clutter rests. */
const ROOM_SURFACES: Record<RoomTheme, Surface[]> = {
	bedroom: [
		{ cx: 430, cy: 408, rx: 255, ry: 52, weight: 4.5 }, // oval rug
		{ cx: 430, cy: 294, rx: 122, ry: 34, weight: 2.8 }, // bed duvet
		{ cx: 145, cy: 388, rx: 86, ry: 44, weight: 2.2 }, // left floor
		{ cx: 735, cy: 388, rx: 82, ry: 44, weight: 2.2 }, // right floor
		{ cx: 662, cy: 256, rx: 36, ry: 12, weight: 0.9 }, // nightstand top
		{ cx: 162, cy: 212, rx: 68, ry: 10, weight: 0.8 } // window sill
	],
	kitchen: [
		{ cx: 430, cy: 312, rx: 382, ry: 16, weight: 3.2 }, // butcher block counter
		{ cx: 168, cy: 410, rx: 128, ry: 44, weight: 2.5 }, // left floor/front
		{ cx: 430, cy: 418, rx: 136, ry: 44, weight: 2.8 }, // middle floor/front
		{ cx: 692, cy: 410, rx: 128, ry: 44, weight: 2.5 }, // right floor/front
		{ cx: 166, cy: 158, rx: 98, ry: 10, weight: 1.0 }, // lower wall shelf
		{ cx: 435, cy: 186, rx: 74, ry: 10, weight: 0.8 } // window sill
	],
	desk: [
		{ cx: 430, cy: 378, rx: 325, ry: 60, weight: 5.2 }, // wide oak desk
		{ cx: 140, cy: 356, rx: 84, ry: 40, weight: 2.2 }, // left desk corner
		{ cx: 720, cy: 356, rx: 84, ry: 40, weight: 2.2 }, // right desk corner
		{ cx: 695, cy: 256, rx: 78, ry: 12, weight: 1.0 }, // bookshelf bottom lip
		{ cx: 695, cy: 180, rx: 72, ry: 10, weight: 0.8 } // middle bookshelf
	],
	living: [
		{ cx: 430, cy: 410, rx: 295, ry: 52, weight: 4.8 }, // woven rug
		{ cx: 430, cy: 274, rx: 182, ry: 32, weight: 3.0 }, // sofa cushions
		{ cx: 106, cy: 392, rx: 60, ry: 40, weight: 1.8 }, // left floor
		{ cx: 754, cy: 392, rx: 60, ry: 40, weight: 1.8 }, // right floor
		{ cx: 112, cy: 298, rx: 46, ry: 14, weight: 0.8 }, // left side table
		{ cx: 748, cy: 298, rx: 46, ry: 14, weight: 0.8 } // right side table
	],
	playroom: [
		{ cx: 468, cy: 406, rx: 275, ry: 56, weight: 4.8 }, // round play rug
		{ cx: 145, cy: 392, rx: 92, ry: 44, weight: 2.5 }, // left floor
		{ cx: 756, cy: 394, rx: 70, ry: 42, weight: 2.2 }, // right floor
		{ cx: 195, cy: 170, rx: 98, ry: 12, weight: 1.1 }, // toy cubby top
		{ cx: 695, cy: 274, rx: 96, ry: 18, weight: 1.2 } // bench / toy chest top
	]
};

export type RoomItem = {
	id: number;
	category: Category;
	variant: ItemVariant;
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

/** Full, lived-in ramp: Room 1 starts at 42 items (14 baskets) across 6 categories and climbs to 108 items. */
export function levelShape(level: number): LevelShape {
	const lv = Math.max(1, Math.floor(level));
	const theme = THEMES[(lv - 1) % THEMES.length];
	const categoryCount = Math.min(ALL_CATEGORIES.length, 6 + (lv - 1));
	const basketsTotal = Math.min(36, 14 + (lv - 1) * 3);
	const clusters = Math.min(18, 10 + Math.floor((lv - 1) * 1.5));
	return { theme, categoryCount, basketsTotal, perBasket: 3, clusters };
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
	return new Set(coverDepths(items).keys());
}

/** How many unpicked items overlap above each item (0 = exposed). */
export function coverDepths(items: RoomItem[]): Map<number, number> {
	const depths = new Map<number, number>();
	const remaining = items.filter((i) => !i.picked);
	for (let i = 0; i < remaining.length; i++) {
		const lower = remaining[i];
		let count = 0;
		for (let j = 0; j < remaining.length; j++) {
			const upper = remaining[j];
			if (upper.z > lower.z && itemsOverlap(lower, upper)) count += 1;
		}
		if (count > 0) depths.set(lower.id, count);
	}
	return depths;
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

function pickSurface(surfaces: Surface[], rand: () => number): Surface {
	const total = surfaces.reduce((acc, s) => acc + s.weight, 0);
	let r = rand() * total;
	for (const s of surfaces) {
		r -= s.weight;
		if (r <= 0) return s;
	}
	return surfaces[0];
}

/** Build a deterministic, solvable cluttered room with items anchored to room surfaces. */
export function levelFor(level: number): GameState {
	const lv = Math.max(1, Math.floor(level));
	const shape = levelShape(lv);
	const rand = seeded(lv * 7919 + 1337);

	// Blend room-fitting categories with surprise out-of-place clutter for personality and variety.
	const affinity = shuffle(THEME_CATEGORIES[shape.theme], rand);
	const others = shuffle(
		ALL_CATEGORIES.filter((c) => !THEME_CATEGORIES[shape.theme].includes(c)),
		rand
	);
	const affinityTake = Math.min(affinity.length, Math.ceil(shape.categoryCount * 0.6));
	const chosenCategories = shuffle(
		[...affinity.slice(0, affinityTake), ...others].slice(0, shape.categoryCount),
		rand
	);

	// Build basket specs spread evenly across chosen categories.
	const basketSpecs: { category: Category; need: number }[] = [];
	for (let i = 0; i < shape.basketsTotal; i++) {
		basketSpecs.push({
			category: chosenCategories[i % chosenCategories.length],
			need: shape.perBasket
		});
	}

	// Build item pool matching exact basket quotas, cycling through shuffled unique variants per category.
	const variantOrder = new Map<Category, ItemVariant[]>();
	const variantCursor = new Map<Category, number>();
	for (const cat of chosenCategories) {
		variantOrder.set(cat, shuffle([0, 1, 2, 3, 4, 5] as ItemVariant[], rand));
		variantCursor.set(cat, 0);
	}
	const rawItems: { category: Category; variant: ItemVariant }[] = [];
	for (const spec of basketSpecs) {
		const order = variantOrder.get(spec.category)!;
		for (let k = 0; k < spec.need; k++) {
			const cur = variantCursor.get(spec.category) ?? 0;
			rawItems.push({ category: spec.category, variant: order[cur % order.length] });
			variantCursor.set(spec.category, cur + 1);
		}
	}
	const shuffledItems = shuffle(rawItems, rand);

	// Seed well-spaced pile centers on real physical surfaces so nothing floats on walls or forms giant towers.
	const surfaces = ROOM_SURFACES[shape.theme];
	const clusterCenters: { x: number; y: number; spreadX: number; spreadY: number }[] = [];
	for (let c = 0; c < shape.clusters; c++) {
		let best: { x: number; y: number; spreadX: number; spreadY: number } | null = null;
		let bestMinDist = -1;
		for (let attempt = 0; attempt < 24; attempt++) {
			const s = pickSurface(surfaces, rand);
			const a = rand() * Math.PI * 2;
			const dist = Math.sqrt(rand());
			const cx = s.cx + Math.cos(a) * s.rx * dist * 0.9;
			const cy = s.cy + Math.sin(a) * s.ry * dist * 0.85;
			const minDist =
				clusterCenters.length === 0
					? 999
					: Math.min(...clusterCenters.map((o) => Math.hypot(cx - o.x, cy - o.y)));
			if (minDist > bestMinDist) {
				bestMinDist = minDist;
				best = {
					x: cx,
					y: cy,
					spreadX: Math.min(76, Math.max(42, s.rx * 0.48)),
					spreadY: Math.min(40, Math.max(18, s.ry * 0.78))
				};
			}
			if (minDist >= 82) break;
		}
		clusterCenters.push(best!);
	}

	// Place items in rich, readable, slightly overlapping piles around those surface anchors.
	const items: RoomItem[] = shuffledItems.map((entry, idx) => {
		const center = clusterCenters[idx % clusterCenters.length];
		const angle = rand() * Math.PI * 2;
		const mag = (idx < shape.clusters ? 0.32 : 0.95) * Math.sqrt(rand());
		const r = 28;
		const x = Math.round(
			Math.max(42, Math.min(ROOM_W - 42, center.x + Math.cos(angle) * center.spreadX * mag))
		);
		const y = Math.round(
			Math.max(138, Math.min(ROOM_H - 42, center.y + Math.sin(angle) * center.spreadY * mag))
		);
		const rot = Math.round((rand() - 0.5) * 56);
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

	// Order the first 3 active baskets to be distinct categories that are actually exposed at start.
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
