// Uncoil: Rush Hour with snakes. Slide colourful snakes along their own line to
// clear a path for the golden snake to slither out through the burrow on the
// right edge. Pure, seeded, and BFS-verified for exact par.

import { seeded } from '../random.ts';

export type Axis = 'h' | 'v';

export type Snake = {
	id: number;
	/** True for the golden snake trying to reach the burrow. */
	gold?: boolean;
	/** Index into the UI palette (ignored for gold). */
	colour: number;
	axis: Axis;
	/** Fixed lane: row for 'h', column for 'v'. */
	lane: number;
	/** Starting cell along its axis (x for 'h', y for 'v'). */
	pos: number;
	/** Length in cells (2 or 3). */
	length: number;
	/** Which end has the head: 1 = right/down, -1 = left/up. Gold always faces right (1). */
	facing: 1 | -1;
};

export type Puzzle = {
	size: number;
	exitRow: number;
	snakes: Snake[];
	/** Shortest number of moves to get the golden snake to the burrow. */
	par: number;
};

export type Move = {
	snakeId: number;
	to: number;
};

export const SNAKE_COLOURS = 6;

/** Board size and target par range for a level (1 up). */
export function levelShape(level: number) {
	if (level === 1) return { size: 5, minPar: 3, maxPar: 4 };
	if (level === 2) return { size: 5, minPar: 5, maxPar: 6 };
	if (level === 3) return { size: 6, minPar: 6, maxPar: 7 };
	if (level === 4) return { size: 6, minPar: 8, maxPar: 9 };
	if (level === 5) return { size: 6, minPar: 10, maxPar: 11 };
	if (level === 6) return { size: 6, minPar: 11, maxPar: 14 };
	const minPar = Math.min(12 + Math.floor((level - 6) / 2), 16);
	return { size: 6, minPar, maxPar: minPar + 10 };
}

/** Builds a flat occupancy grid (-1 = empty, else snake index). */
function fillGrid(
	size: number,
	snakes: readonly Snake[],
	positions: readonly number[],
	grid: Int8Array
) {
	grid.fill(-1);
	for (let i = 0; i < snakes.length; i++) {
		const s = snakes[i];
		const p = positions[i];
		if (s.axis === 'h') {
			const base = s.lane * size;
			for (let k = 0; k < s.length; k++) grid[base + p + k] = i;
		} else {
			for (let k = 0; k < s.length; k++) grid[(p + k) * size + s.lane] = i;
		}
	}
}

/** Valid [min, max] slide range for snake `snakeId` in the current board state. */
export function bounds(puzzle: Puzzle, snakeId: number): { min: number; max: number } {
	const idx = puzzle.snakes.findIndex((s) => s.id === snakeId);
	if (idx === -1) return { min: 0, max: 0 };
	const s = puzzle.snakes[idx];
	const grid = new Int8Array(puzzle.size * puzzle.size);
	fillGrid(
		puzzle.size,
		puzzle.snakes,
		puzzle.snakes.map((sn) => sn.pos),
		grid
	);

	let min = s.pos;
	while (min > 0) {
		const cell =
			s.axis === 'h' ? s.lane * puzzle.size + (min - 1) : (min - 1) * puzzle.size + s.lane;
		if (grid[cell] !== -1) break;
		min--;
	}

	let max = s.pos;
	const limit = puzzle.size - s.length;
	while (max < limit) {
		const next = max + s.length;
		const cell = s.axis === 'h' ? s.lane * puzzle.size + next : next * puzzle.size + s.lane;
		if (grid[cell] !== -1) break;
		max++;
	}

	return { min, max };
}

/** True when the golden snake has reached the burrow at the right edge. */
export function isSolved(puzzle: Puzzle): boolean {
	const gold = puzzle.snakes[0];
	return !!gold?.gold && gold.pos === puzzle.size - gold.length;
}

/** Returns a new puzzle with `snakeId` slid to `to` (clamped to valid bounds). */
export function slide(puzzle: Puzzle, snakeId: number, to: number): Puzzle {
	const { min, max } = bounds(puzzle, snakeId);
	const clamped = Math.max(min, Math.min(max, Math.round(to)));
	return {
		...puzzle,
		snakes: puzzle.snakes.map((s) => (s.id === snakeId ? { ...s, pos: clamped } : s))
	};
}

function encode(positions: readonly number[], base: number): number {
	let key = 0;
	for (let i = 0; i < positions.length; i++) key = key * base + positions[i];
	return key;
}

function decode(key: number, count: number, base: number, out: number[]) {
	let k = key;
	for (let i = count - 1; i >= 0; i--) {
		out[i] = k % base;
		k = (k - out[i]) / base;
	}
}

/**
 * Exact shortest solution (BFS), where sliding one snake any distance along its
 * axis counts as 1 move. Returns null if unsolvable within `maxStates`.
 */
export function solve(puzzle: Puzzle, maxStates = 30_000): Move[] | null {
	const { size, snakes } = puzzle;
	const count = snakes.length;
	const goalPos = size - snakes[0].length;
	const start = snakes.map((s) => s.pos);
	if (start[0] === goalPos) return [];

	const startKey = encode(start, size);
	const visited = new Set<number>([startKey]);
	const queue: number[] = [startKey];
	const parent: number[] = [-1];
	const moveSnake: number[] = [-1];
	const moveTo: number[] = [-1];

	const pos = new Array<number>(count);
	const grid = new Int8Array(size * size);

	for (let head = 0; head < queue.length && visited.size < maxStates; head++) {
		decode(queue[head], count, size, pos);
		fillGrid(size, snakes, pos, grid);

		for (let i = 0; i < count; i++) {
			const s = snakes[i];
			const cur = pos[i];
			const limit = size - s.length;

			// Slide backward
			for (let next = cur - 1; next >= 0; next--) {
				const cell = s.axis === 'h' ? s.lane * size + next : next * size + s.lane;
				if (grid[cell] !== -1) break;
				pos[i] = next;
				const key = encode(pos, size);
				if (!visited.has(key)) {
					visited.add(key);
					queue.push(key);
					parent.push(head);
					moveSnake.push(s.id);
					moveTo.push(next);
				}
			}

			// Slide forward
			for (let next = cur + 1; next <= limit; next++) {
				const lead = next + s.length - 1;
				const cell = s.axis === 'h' ? s.lane * size + lead : lead * size + s.lane;
				if (grid[cell] !== -1) break;
				pos[i] = next;
				if (i === 0 && next === goalPos) {
					const moves: Move[] = [{ snakeId: s.id, to: next }];
					let curIdx = head;
					while (curIdx > 0) {
						moves.push({ snakeId: moveSnake[curIdx], to: moveTo[curIdx] });
						curIdx = parent[curIdx];
					}
					moves.reverse();
					return moves;
				}
				const key = encode(pos, size);
				if (!visited.has(key)) {
					visited.add(key);
					queue.push(key);
					parent.push(head);
					moveSnake.push(s.id);
					moveTo.push(next);
				}
			}

			pos[i] = cur;
		}
	}

	return null;
}

/**
 * Packs a random board with the golden snake on the left (so vertical blockers
 * can occupy the columns right in front of the burrow) and checks its exact
 * shortest solution with BFS.
 */
function sampleBoard(size: number, exitRow: number, rand: () => number): Puzzle | null {
	const grid = new Int8Array(size * size).fill(-1);
	const goldPos = rand() < 0.7 ? 0 : 1;
	const snakes: Snake[] = [
		{
			id: 0,
			gold: true,
			colour: -1,
			axis: 'h',
			lane: exitRow,
			pos: goldPos,
			length: 2,
			facing: 1
		}
	];
	grid[exitRow * size + goldPos] = 0;
	grid[exitRow * size + goldPos + 1] = 0;

	const targetCount = size === 5 ? 6 + Math.floor(rand() * 3) : 10 + Math.floor(rand() * 4);
	let failures = 0;
	while (snakes.length < targetCount && failures < 55) {
		const axis: Axis = rand() < 0.48 ? 'h' : 'v';
		const length = rand() < 0.28 ? 3 : 2;
		const lane = Math.floor(rand() * size);
		// Never place another horizontal snake on the exit row (it would make escaping impossible).
		if (axis === 'h' && lane === exitRow) {
			failures++;
			continue;
		}
		const pos = Math.floor(rand() * (size - length + 1));

		let fits = true;
		for (let k = 0; k < length; k++) {
			const cell = axis === 'h' ? lane * size + pos + k : (pos + k) * size + lane;
			if (grid[cell] !== -1) {
				fits = false;
				break;
			}
		}
		if (!fits) {
			failures++;
			continue;
		}

		const id = snakes.length;
		for (let k = 0; k < length; k++) {
			const cell = axis === 'h' ? lane * size + pos + k : (pos + k) * size + lane;
			grid[cell] = id;
		}
		snakes.push({
			id,
			colour: (id - 1) % SNAKE_COLOURS,
			axis,
			lane,
			pos,
			length,
			facing: rand() < 0.5 ? 1 : -1
		});
		failures = 0;
	}

	if (snakes.length < (size === 5 ? 5 : 9)) return null;

	const candidate: Puzzle = { size, exitRow, snakes, par: 0 };
	const solution = solve(candidate, 8_000);
	if (!solution || solution.length < 2) return null;
	candidate.par = solution.length;
	return candidate;
}

/** Generates a solvable Rush Hour snake puzzle matching the level's target par. */
export function generate(level: number, rand: () => number): Puzzle {
	const { size, minPar, maxPar } = levelShape(level);
	const exitRow = Math.floor((size - 1) / 2);

	let best: Puzzle | null = null;
	let bestErr = Infinity;

	const attempts = minPar >= 12 ? 160 : 80;
	for (let k = 0; k < attempts; k++) {
		const p = sampleBoard(size, exitRow, rand);
		if (!p) continue;
		if (p.par >= minPar && p.par <= maxPar) return p;
		const err = p.par < minPar ? minPar - p.par : p.par - maxPar;
		if (err < bestErr) {
			best = p;
			bestErr = err;
		}
	}

	if (best) return best;

	// Fallback (should never trigger, but keeps generate total).
	return {
		size: 5,
		exitRow: 2,
		par: 2,
		snakes: [
			{ id: 0, gold: true, colour: -1, axis: 'h', lane: 2, pos: 0, length: 2, facing: 1 },
			{ id: 1, colour: 0, axis: 'v', lane: 3, pos: 1, length: 2, facing: -1 }
		]
	};
}

/** Level n (1 up): the same for everyone, seeded from n. */
export const levelFor = (n: number) => generate(n, seeded(n * 2654435761 + 97));
