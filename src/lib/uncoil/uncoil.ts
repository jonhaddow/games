// Uncoil: the rules. A grid packed with coiled snakes; tap one to slither it
// straight ahead off the board. If another snake is in its way, it bonks and
// springs back. Pure and seeded, so it's unit tested.

import { seeded } from '../random.ts';

export type Dir = 'N' | 'E' | 'S' | 'W';

export type Cell = { x: number; y: number };

export type Snake = {
	id: number;
	/** Index into the snake colour palette. */
	colour: number;
	/** Ordered from head (index 0) to tail (last). Neighbours differ by 1 orthogonally. */
	cells: Cell[];
	/** Direction the head faces (always away from cells[1]). */
	dir: Dir;
};

export type Puzzle = {
	cols: number;
	rows: number;
	snakes: Snake[];
};

export type Blocker = {
	snakeId: number;
	cell: Cell;
	/** Cells ahead of the head (1 = immediately touching). */
	distance: number;
};

export const DIRS: Record<Dir, { dx: number; dy: number }> = {
	N: { dx: 0, dy: -1 },
	E: { dx: 1, dy: 0 },
	S: { dx: 0, dy: 1 },
	W: { dx: -1, dy: 0 }
};

const DIR_LIST: Dir[] = ['N', 'E', 'S', 'W'];

/** Number of distinct snake colours in the UI palette. */
export const SNAKE_COLOURS = 7;

/** Grid size for a level (1 up), capped to stay comfortable on a phone. */
export function levelSize(level: number) {
	return {
		cols: Math.min(4 + Math.floor(level / 2), 7),
		rows: Math.min(4 + Math.floor((level + 1) / 2), 8)
	};
}

/** All cells strictly ahead of `head` in `dir`, up to the edge of the board. */
export function ray(size: { cols: number; rows: number }, head: Cell, dir: Dir): Cell[] {
	const { dx, dy } = DIRS[dir];
	const out: Cell[] = [];
	let x = head.x + dx;
	let y = head.y + dy;
	while (x >= 0 && y >= 0 && x < size.cols && y < size.rows) {
		out.push({ x, y });
		x += dx;
		y += dy;
	}
	return out;
}

/**
 * The first occupied cell along a snake's escape ray, or null if the path to
 * the edge is clear (so the snake can slither off the board).
 */
export function blocker(
	puzzle: Puzzle,
	snakeId: number,
	removed: ReadonlySet<number> = new Set()
): Blocker | null {
	const snake = puzzle.snakes.find((s) => s.id === snakeId);
	if (!snake || removed.has(snakeId)) return null;

	const occupied = new Map<number, number>();
	for (const other of puzzle.snakes) {
		if (removed.has(other.id)) continue;
		for (const c of other.cells) occupied.set(c.y * puzzle.cols + c.x, other.id);
	}

	const ahead = ray(puzzle, snake.cells[0], snake.dir);
	for (let i = 0; i < ahead.length; i++) {
		const c = ahead[i];
		const hit = occupied.get(c.y * puzzle.cols + c.x);
		if (hit !== undefined) return { snakeId: hit, cell: c, distance: i + 1 };
	}
	return null;
}

/**
 * Finds an order to clear every snake, or null if the board is deadlocked.
 * Because clearing a snake only unblocks others, greedy peeling is exact.
 */
export function solve(puzzle: Puzzle): number[] | null {
	const removed = new Set<number>();
	const order: number[] = [];
	while (removed.size < puzzle.snakes.length) {
		let progress = false;
		for (const s of puzzle.snakes) {
			if (removed.has(s.id)) continue;
			if (!blocker(puzzle, s.id, removed)) {
				removed.add(s.id);
				order.push(s.id);
				progress = true;
			}
		}
		if (!progress) return null;
	}
	return order;
}

/** How many snakes are initially blocked by at least one other snake. */
export function initiallyBlocked(puzzle: Puzzle): number {
	return puzzle.snakes.filter((s) => blocker(puzzle, s.id) !== null).length;
}

function buildOnce(level: number, rand: () => number): Puzzle {
	const { cols, rows } = levelSize(level);
	const grid = new Int16Array(cols * rows).fill(-1);
	const rayMask = new Uint8Array(cols * rows);
	const placed: { cells: Cell[]; dir: Dir }[] = [];

	const maxLen = Math.min(3 + Math.floor(level / 2), 6);
	const idx = (x: number, y: number) => y * cols + x;
	const inBounds = (x: number, y: number) => x >= 0 && y >= 0 && x < cols && y < rows;

	// Place snakes in reverse escape order: each new snake has a clear ray past
	// all already-placed snakes, so it can escape before them. Preferring cells
	// on earlier snakes' rays makes the snakes interlock.
	while (true) {
		type Candidate = { head: Cell; neck: Cell; dir: Dir; blocksExisting: boolean };
		const candidates: Candidate[] = [];

		for (let y = 0; y < rows; y++) {
			for (let x = 0; x < cols; x++) {
				if (grid[idx(x, y)] !== -1) continue;
				for (const dir of DIR_LIST) {
					const { dx, dy } = DIRS[dir];
					const nx = x - dx;
					const ny = y - dy;
					if (!inBounds(nx, ny) || grid[idx(nx, ny)] !== -1) continue;

					// Escape ray must not hit any already-placed snake.
					let clear = true;
					let rx = x + dx;
					let ry = y + dy;
					while (inBounds(rx, ry)) {
						if (grid[idx(rx, ry)] !== -1) {
							clear = false;
							break;
						}
						rx += dx;
						ry += dy;
					}
					if (!clear) continue;

					const blocksExisting = rayMask[idx(x, y)] > 0 || rayMask[idx(nx, ny)] > 0;
					candidates.push({ head: { x, y }, neck: { x: nx, y: ny }, dir, blocksExisting });
				}
			}
		}

		if (candidates.length === 0) break;

		// Prefer candidates that block an existing snake's escape ray.
		const blocking = candidates.filter((c) => c.blocksExisting);
		const pool = blocking.length > 0 && rand() < 0.85 ? blocking : candidates;
		const pick = pool[Math.floor(rand() * pool.length)];

		const ownRay = new Set(ray({ cols, rows }, pick.head, pick.dir).map((c) => idx(c.x, c.y)));
		const cells: Cell[] = [pick.head, pick.neck];
		const used = new Set([idx(pick.head.x, pick.head.y), idx(pick.neck.x, pick.neck.y)]);
		const targetLen = 2 + Math.floor(rand() * (maxLen - 1));

		while (cells.length < targetLen) {
			const tail = cells[cells.length - 1];
			const prev = cells[cells.length - 2];
			const prevDx = tail.x - prev.x;
			const prevDy = tail.y - prev.y;

			const options: { cell: Cell; weight: number }[] = [];
			for (const d of DIR_LIST) {
				const { dx, dy } = DIRS[d];
				const tx = tail.x + dx;
				const ty = tail.y + dy;
				if (!inBounds(tx, ty)) continue;
				const i = idx(tx, ty);
				if (grid[i] !== -1 || used.has(i) || ownRay.has(i)) continue;

				// Bias toward bending (for coiled shapes) and covering existing rays (for interlocking).
				const turned = dx !== prevDx || dy !== prevDy;
				const weight = 1 + (turned ? 2 : 0) + (rayMask[i] > 0 ? 3 : 0);
				options.push({ cell: { x: tx, y: ty }, weight });
			}
			if (options.length === 0) break;

			const total = options.reduce((s, o) => s + o.weight, 0);
			let r = rand() * total;
			let chosen = options[options.length - 1].cell;
			for (const o of options) {
				r -= o.weight;
				if (r <= 0) {
					chosen = o.cell;
					break;
				}
			}
			cells.push(chosen);
			used.add(idx(chosen.x, chosen.y));
		}

		const id = placed.length;
		for (const c of cells) grid[idx(c.x, c.y)] = id;
		for (const i of ownRay) rayMask[i]++;
		placed.push({ cells, dir: pick.dir });
	}

	// Pick colours so touching snakes don't share one when avoidable.
	const colours = new Array<number>(placed.length).fill(-1);
	for (let i = 0; i < placed.length; i++) {
		const neighbourColours = new Set<number>();
		for (const c of placed[i].cells) {
			for (const d of DIR_LIST) {
				const nx = c.x + DIRS[d].dx;
				const ny = c.y + DIRS[d].dy;
				if (!inBounds(nx, ny)) continue;
				const other = grid[idx(nx, ny)];
				if (other !== -1 && other !== i && colours[other] !== -1) {
					neighbourColours.add(colours[other]);
				}
			}
		}
		const choices: number[] = [];
		for (let col = 0; col < SNAKE_COLOURS; col++) {
			if (!neighbourColours.has(col)) choices.push(col);
		}
		const pool = choices.length > 0 ? choices : [0, 1, 2, 3, 4, 5, 6];
		colours[i] = pool[Math.floor(rand() * pool.length)];
	}

	// Shuffle order so snake IDs don't reveal the peel order.
	const order = placed.map((_, i) => i);
	for (let i = order.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[order[i], order[j]] = [order[j], order[i]];
	}

	const snakes: Snake[] = order.map((orig, id) => ({
		id,
		colour: colours[orig],
		cells: placed[orig].cells,
		dir: placed[orig].dir
	}));

	return { cols, rows, snakes };
}

/**
 * Generates a solvable puzzle for a level, picking the most interlocked of a
 * few attempts so puzzles feel tangled rather than all-free.
 */
export function generate(level: number, rand: () => number): Puzzle {
	let best = buildOnce(level, rand);
	let bestScore = initiallyBlocked(best);
	const tries = level === 1 ? 3 : 6;
	for (let k = 1; k < tries; k++) {
		const candidate = buildOnce(level, rand);
		const score = initiallyBlocked(candidate);
		if (
			score > bestScore ||
			(score === bestScore && candidate.snakes.length > best.snakes.length)
		) {
			best = candidate;
			bestScore = score;
		}
	}
	return best;
}

/** Level n (1 up): the same for everyone, seeded from n. */
export const levelFor = (n: number) => generate(n, seeded(n * 104729 + 17));

export type Point = { x: number; y: number };

/**
 * Samples a snake's spine (tail -> head) shifted forward along its escape ray
 * by `offset` grid cells. Used to smoothly uncoil a snake off the board or
 * bonk it into a blocker and spring back.
 */
export function sampleSpine(snake: Snake, offset: number): Point[] {
	const { dx, dy } = DIRS[snake.dir];
	// Full polyline from tail -> ... -> head -> far past the head.
	const tailToHead: Point[] = [];
	for (let i = snake.cells.length - 1; i >= 0; i--) {
		tailToHead.push({ x: snake.cells[i].x + 0.5, y: snake.cells[i].y + 0.5 });
	}
	const bodyLen = tailToHead.length - 1;
	const head = tailToHead[tailToHead.length - 1];
	const extra = Math.max(0, offset) + 1;
	tailToHead.push({ x: head.x + dx * extra, y: head.y + dy * extra });

	const startDist = Math.max(0, offset);
	const endDist = startDist + bodyLen;

	const pointAt = (dist: number): Point => {
		let acc = 0;
		for (let i = 0; i < tailToHead.length - 1; i++) {
			const a = tailToHead[i];
			const b = tailToHead[i + 1];
			const seg = Math.hypot(b.x - a.x, b.y - a.y);
			if (dist <= acc + seg || i === tailToHead.length - 2) {
				const t = seg === 0 ? 0 : Math.min(1, Math.max(0, (dist - acc) / seg));
				return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
			}
			acc += seg;
		}
		return tailToHead[tailToHead.length - 1];
	};

	const result: Point[] = [pointAt(startDist)];
	let acc = 0;
	for (let i = 0; i < tailToHead.length - 1; i++) {
		const a = tailToHead[i];
		const b = tailToHead[i + 1];
		const seg = Math.hypot(b.x - a.x, b.y - a.y);
		acc += seg;
		if (acc > startDist + 1e-6 && acc < endDist - 1e-6) {
			result.push(b);
		}
	}
	result.push(pointAt(endDist));
	return result;
}
