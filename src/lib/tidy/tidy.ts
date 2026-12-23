import { seeded } from '#lib/random.ts';

export const ROOM_W = 720;
export const ROOM_H = 560;
export const TRAY_SIZE = 7;
export const ACTIVE_BASKETS = 3;
export const UNDOS_PER_ROUND = 2;
export const HINTS_PER_ROUND = 2;

export const VARIANTS_PER_CATEGORY = 4;

export type ItemVariant = 0 | 1 | 2 | 3;

export type Category =
	| 'clothes'
	| 'shoes'
	| 'food'
	| 'drinks'
	| 'books'
	| 'toys'
	| 'plants'
	| 'tech'
	| 'music'
	| 'art'
	| 'sports'
	| 'bathroom';

export type RoomTheme = 'bedroom' | 'kitchen' | 'desk' | 'living' | 'playroom';

export type CategoryMeta = {
	key: Category;
	label: string;
	colour: string;
	tint: string;
	dark: string;
	items: readonly [string, string, string, string];
};

export const CATEGORIES: Record<Category, CategoryMeta> = {
	clothes: {
		key: 'clothes',
		label: 'Clothes',
		colour: '#2e9bd6',
		tint: '#dff2fc',
		dark: '#1b5f85',
		items: ['T-shirt', 'Sock', 'Jeans', 'Dress']
	},
	shoes: {
		key: 'shoes',
		label: 'Shoes',
		colour: '#9e603b',
		tint: '#f7e6da',
		dark: '#663a1f',
		items: ['Sneaker', 'Rain boot', 'Flip-flop', 'Roller skate']
	},
	food: {
		key: 'food',
		label: 'Food',
		colour: '#f08024',
		tint: '#ffebd9',
		dark: '#944411',
		items: ['Apple', 'Banana', 'Donut', 'Pizza']
	},
	drinks: {
		key: 'drinks',
		label: 'Drinks',
		colour: '#26a69a',
		tint: '#dcf6f3',
		dark: '#18635e',
		items: ['Mug', 'Coffee cup', 'Water bottle', 'Juice box']
	},
	books: {
		key: 'books',
		label: 'Books',
		colour: '#4e6bc9',
		tint: '#e4eaff',
		dark: '#2c3f7a',
		items: ['Hardcover', 'Open book', 'Notebook', 'Book stack']
	},
	toys: {
		key: 'toys',
		label: 'Toys',
		colour: '#eab32e',
		tint: '#fff5d4',
		dark: '#8c6409',
		items: ['Rubber duck', 'Teddy bear', 'Toy car', 'Rocket']
	},
	plants: {
		key: 'plants',
		label: 'Plants',
		colour: '#3fa352',
		tint: '#e1f5e3',
		dark: '#26612d',
		items: ['Fern', 'Cactus', 'Sunflower', 'Tulip']
	},
	tech: {
		key: 'tech',
		label: 'Tech',
		colour: '#4b6378',
		tint: '#e3edf5',
		dark: '#273847',
		items: ['Controller', 'Camera', 'Phone', 'Laptop']
	},
	music: {
		key: 'music',
		label: 'Music',
		colour: '#76942a',
		tint: '#eff4dc',
		dark: '#465915',
		items: ['Guitar', 'Record', 'Drum', 'Keyboard']
	},
	art: {
		key: 'art',
		label: 'Art',
		colour: '#df4e9a',
		tint: '#fde4f0',
		dark: '#8c2257',
		items: ['Palette', 'Scissors', 'Pencil', 'Brush']
	},
	sports: {
		key: 'sports',
		label: 'Sports',
		colour: '#cf3f3f',
		tint: '#fde5e4',
		dark: '#822323',
		items: ['Football', 'Basketball', 'Racket', 'Bat & ball']
	},
	bathroom: {
		key: 'bathroom',
		label: 'Bathroom',
		colour: '#9b62d6',
		tint: '#f1e7fc',
		dark: '#5b318f',
		items: ['Toothbrush', 'Comb', 'Soap', 'Toilet roll']
	}
};

export const ALL_CATEGORIES: Category[] = [
	'clothes',
	'shoes',
	'food',
	'drinks',
	'books',
	'toys',
	'plants',
	'tech',
	'music',
	'art',
	'sports',
	'bathroom'
];

export const TOTAL_UNIQUE_ITEMS = ALL_CATEGORIES.length * VARIANTS_PER_CATEGORY;

/** Categories that naturally belong in each room, blended with surprise clutter. */
const THEME_CATEGORIES: Record<RoomTheme, Category[]> = {
	bedroom: ['clothes', 'shoes', 'books', 'bathroom', 'tech', 'plants'],
	kitchen: ['food', 'drinks', 'plants', 'art', 'books', 'bathroom'],
	desk: ['books', 'tech', 'art', 'drinks', 'plants', 'music'],
	living: ['books', 'music', 'plants', 'drinks', 'tech', 'food'],
	playroom: ['toys', 'art', 'sports', 'music', 'shoes', 'food']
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

/** High-angle floor & furniture zones in each room (720 × 560) for extra pile mounds on top of the full-room carpet. */
const ROOM_SURFACES: Record<RoomTheme, Surface[]> = {
	bedroom: [
		{ cx: 360, cy: 365, rx: 285, ry: 140, weight: 4 }, // main rug & floor
		{ cx: 360, cy: 205, rx: 195, ry: 68, weight: 2.5 }, // bed duvet
		{ cx: 115, cy: 420, rx: 88, ry: 78, weight: 2 }, // front-left floor
		{ cx: 605, cy: 420, rx: 88, ry: 78, weight: 2 }, // front-right floor
		{ cx: 120, cy: 210, rx: 72, ry: 55, weight: 1.5 }, // left dresser/floor
		{ cx: 600, cy: 210, rx: 72, ry: 55, weight: 1.5 } // right nightstand/floor
	],
	kitchen: [
		{ cx: 360, cy: 330, rx: 155, ry: 88, weight: 3.5 }, // dining table & chairs
		{ cx: 360, cy: 170, rx: 305, ry: 44, weight: 2.8 }, // wrap-around counters & stove
		{ cx: 135, cy: 445, rx: 108, ry: 68, weight: 2.5 }, // front-left kitchen floor
		{ cx: 360, cy: 465, rx: 148, ry: 58, weight: 2.8 }, // front-center floor
		{ cx: 585, cy: 445, rx: 108, ry: 68, weight: 2.5 } // front-right floor
	],
	desk: [
		{ cx: 360, cy: 240, rx: 295, ry: 80, weight: 3.8 }, // wide wrap-around oak desk
		{ cx: 360, cy: 425, rx: 285, ry: 90, weight: 4 }, // study rug & floor
		{ cx: 120, cy: 360, rx: 86, ry: 98, weight: 2 }, // left corner
		{ cx: 600, cy: 360, rx: 86, ry: 98, weight: 2 } // right corner
	],
	living: [
		{ cx: 360, cy: 385, rx: 285, ry: 122, weight: 4.5 }, // coffee table & woven rug
		{ cx: 360, cy: 200, rx: 235, ry: 60, weight: 3 }, // wide sofa cushions
		{ cx: 112, cy: 325, rx: 80, ry: 102, weight: 2 }, // left side table & floor
		{ cx: 608, cy: 325, rx: 80, ry: 102, weight: 2 } // right side table & floor
	],
	playroom: [
		{ cx: 360, cy: 365, rx: 275, ry: 138, weight: 4.5 }, // giant round play mat
		{ cx: 162, cy: 192, rx: 122, ry: 58, weight: 2.2 }, // toy cubby zone
		{ cx: 558, cy: 192, rx: 122, ry: 58, weight: 2.2 }, // craft table & toy chest
		{ cx: 118, cy: 455, rx: 88, ry: 62, weight: 1.8 }, // front-left floor
		{ cx: 602, cy: 455, rx: 88, ry: 62, weight: 1.8 } // front-right floor
	]
};

export type RoomItem = {
	id: number;
	category: Category;
	variant: ItemVariant;
	x: number;
	y: number;
	r: number;
	scale: number;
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
			lost: boolean;
	  }
	| { kind: 'tray'; itemId: number; trayIndex: number; lost: boolean };

export type LevelShape = {
	theme: RoomTheme;
	categoryCount: number;
	basketsTotal: number;
	perBasket: number;
	clusters: number;
};

/** Wall-to-wall clutter ramp: Room 1 starts at 140 items (28 baskets × 5) and climbs to 180 items. */
export function levelShape(level: number): LevelShape {
	const lv = Math.max(1, Math.floor(level));
	const theme = THEMES[(lv - 1) % THEMES.length];
	const categoryCount = Math.min(ALL_CATEGORIES.length, 8 + (lv - 1));
	const basketsTotal = Math.min(36, 28 + (lv - 1) * 2);
	const clusters = Math.min(20, 14 + (lv - 1));
	return { theme, categoryCount, basketsTotal, perBasket: 5, clusters };
}

/** Whether two items overlap enough for the upper one to block the lower one. */
export function itemsOverlap(a: RoomItem, b: RoomItem): boolean {
	const dx = a.x - b.x;
	const dy = a.y - b.y;
	const dist = Math.hypot(dx, dy);
	return dist < (a.r + b.r) * 0.46;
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
	const allVariants = Array.from({ length: VARIANTS_PER_CATEGORY }, (_v, i) => i as ItemVariant);
	const variantOrder = new Map<Category, ItemVariant[]>();
	const variantCursor = new Map<Category, number>();
	for (const cat of chosenCategories) {
		variantOrder.set(cat, shuffle(allVariants, rand));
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

	// Layer 1: dense jittered full-room carpet (13 cols × 8 rows = 104 slots) so no bare floor shows.
	const MIN_X = 38;
	const MAX_X = ROOM_W - 38;
	const MIN_Y = 116;
	const MAX_Y = ROOM_H - 36;
	const cols = 13;
	const rows = 8;
	const stepX = (MAX_X - MIN_X) / (cols - 1);
	const stepY = (MAX_Y - MIN_Y) / (rows - 1);

	const carpetSlots: { x: number; y: number }[] = [];
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const stagger = row % 2 === 1 ? stepX * 0.24 : -stepX * 0.14;
			const jx = (rand() - 0.5) * stepX * 0.44;
			const jy = (rand() - 0.5) * stepY * 0.44;
			carpetSlots.push({
				x: Math.round(Math.max(MIN_X, Math.min(MAX_X, MIN_X + col * stepX + stagger + jx))),
				y: Math.round(Math.max(MIN_Y, Math.min(MAX_Y, MIN_Y + row * stepY + jy)))
			});
		}
	}
	const shuffledCarpet = shuffle(carpetSlots, rand);

	// Layer 2+: extra overlapping mounds anchored to room furniture/floor surfaces for digging depth.
	const surfaces = ROOM_SURFACES[shape.theme];
	const clusterCenters: { x: number; y: number; spreadX: number; spreadY: number }[] = [];
	for (let c = 0; c < shape.clusters; c++) {
		let best: { x: number; y: number; spreadX: number; spreadY: number } | null = null;
		let bestMinDist = -1;
		for (let attempt = 0; attempt < 20; attempt++) {
			const s = pickSurface(surfaces, rand);
			const a = rand() * Math.PI * 2;
			const dist = Math.sqrt(rand());
			const cx = s.cx + Math.cos(a) * s.rx * dist * 0.92;
			const cy = s.cy + Math.sin(a) * s.ry * dist * 0.88;
			const minDist =
				clusterCenters.length === 0
					? 999
					: Math.min(...clusterCenters.map((o) => Math.hypot(cx - o.x, cy - o.y)));
			if (minDist > bestMinDist) {
				bestMinDist = minDist;
				best = {
					x: cx,
					y: cy,
					spreadX: Math.min(68, Math.max(40, s.rx * 0.4)),
					spreadY: Math.min(52, Math.max(30, s.ry * 0.48))
				};
			}
			if (minDist >= 80) break;
		}
		clusterCenters.push(best!);
	}

	const items: RoomItem[] = shuffledItems.map((entry, idx) => {
		let x: number;
		let y: number;
		if (idx < shuffledCarpet.length) {
			x = shuffledCarpet[idx].x;
			y = shuffledCarpet[idx].y;
		} else {
			const moundIdx = idx - shuffledCarpet.length;
			const center = clusterCenters[moundIdx % clusterCenters.length];
			const angle = rand() * Math.PI * 2;
			const mag = Math.sqrt(rand());
			x = Math.round(
				Math.max(MIN_X, Math.min(MAX_X, center.x + Math.cos(angle) * center.spreadX * mag))
			);
			y = Math.round(
				Math.max(MIN_Y, Math.min(MAX_Y, center.y + Math.sin(angle) * center.spreadY * mag))
			);
		}
		const scale = Number((1.06 + rand() * 0.24).toFixed(2));
		const r = Math.round(30 * scale);
		const rot = Math.round((rand() - 0.5) * 66);
		return {
			id: idx + 1,
			category: entry.category,
			variant: entry.variant,
			x,
			y,
			r,
			scale,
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

	const basket = state.baskets.find((b) => b.category === item.category && b.got < b.need);
	if (!basket && state.tray.length >= TRAY_SIZE) return { kind: 'blocked', itemId };

	state.undoSnapshot = makeSnapshot(state);
	state.hintItemId = null;
	item.picked = true;
	state.moves += 1;

	if (basket) {
		basket.got += 1;
		const completedBaskets: number[] = [];
		const autoDrained: { itemId: number; basketId: number }[] = [];
		refillAndDrain(state, completedBaskets, autoDrained);
		const won = isWon(state);
		const lost = !won && isStuck(state);
		if (won) state.status = 'won';
		else if (lost) state.status = 'lost';
		return {
			kind: 'basket',
			itemId,
			basketId: basket.id,
			completedBaskets,
			autoDrained,
			won,
			lost
		};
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

/** Use a round hint. Returns the highlighted item ID, or null if unavailable or already showing. */
export function useHint(state: GameState): number | null {
	if (state.status !== 'playing' || state.hintsLeft <= 0 || state.hintItemId !== null) return null;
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
