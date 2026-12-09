import { describe, expect, it } from 'vitest';
import {
	DIRS,
	blocker,
	generate,
	initiallyBlocked,
	levelFor,
	levelSize,
	ray,
	sampleSpine,
	solve,
	type Puzzle
} from './uncoil.ts';
import { seeded } from '../random.ts';

describe('ray & blocker', () => {
	const puzzle: Puzzle = {
		cols: 4,
		rows: 4,
		snakes: [
			{
				id: 0,
				colour: 0,
				dir: 'E',
				cells: [
					{ x: 1, y: 1 },
					{ x: 0, y: 1 }
				]
			},
			{
				id: 1,
				colour: 1,
				dir: 'N',
				cells: [
					{ x: 3, y: 0 },
					{ x: 3, y: 1 },
					{ x: 3, y: 2 }
				]
			}
		]
	};

	it('lists cells strictly ahead of the head', () => {
		expect(ray(puzzle, { x: 1, y: 1 }, 'E')).toEqual([
			{ x: 2, y: 1 },
			{ x: 3, y: 1 }
		]);
		expect(ray(puzzle, { x: 3, y: 0 }, 'N')).toEqual([]);
	});

	it('finds the first snake blocking an escape ray, and clears once removed', () => {
		expect(blocker(puzzle, 0)).toEqual({ snakeId: 1, cell: { x: 3, y: 1 }, distance: 2 });
		expect(blocker(puzzle, 1)).toBeNull();
		expect(blocker(puzzle, 0, new Set([1]))).toBeNull();
	});

	it('solves by peeling free snakes', () => {
		expect(solve(puzzle)).toEqual([1, 0]);
	});

	it('returns null when snakes deadlock each other', () => {
		const deadlocked: Puzzle = {
			cols: 3,
			rows: 3,
			snakes: [
				{
					id: 0,
					colour: 0,
					dir: 'E',
					cells: [
						{ x: 1, y: 0 },
						{ x: 0, y: 0 }
					]
				},
				{
					id: 1,
					colour: 1,
					dir: 'S',
					cells: [
						{ x: 2, y: 1 },
						{ x: 2, y: 0 }
					]
				},
				{
					id: 2,
					colour: 2,
					dir: 'W',
					cells: [
						{ x: 1, y: 2 },
						{ x: 2, y: 2 }
					]
				},
				{
					id: 3,
					colour: 3,
					dir: 'N',
					cells: [
						{ x: 0, y: 1 },
						{ x: 0, y: 2 }
					]
				}
			]
		};
		expect(solve(deadlocked)).toBeNull();
	});
});

describe('generate', () => {
	it('grows with the level up to a phone-friendly grid', () => {
		expect(levelSize(1)).toEqual({ cols: 4, rows: 5 });
		expect(levelSize(100)).toEqual({ cols: 7, rows: 8 });
	});

	it('always makes valid, non-overlapping, solvable puzzles', () => {
		for (let level = 1; level <= 60; level++) {
			const p = levelFor(level);
			expect(p.snakes.length).toBeGreaterThanOrEqual(3);

			const seen = new Set<string>();
			for (const s of p.snakes) {
				expect(s.cells.length).toBeGreaterThanOrEqual(2);
				// Head faces away from neck.
				const { dx, dy } = DIRS[s.dir];
				expect(s.cells[0].x - s.cells[1].x).toBe(dx);
				expect(s.cells[0].y - s.cells[1].y).toBe(dy);

				for (let i = 0; i < s.cells.length; i++) {
					const c = s.cells[i];
					expect(c.x).toBeGreaterThanOrEqual(0);
					expect(c.x).toBeLessThan(p.cols);
					expect(c.y).toBeGreaterThanOrEqual(0);
					expect(c.y).toBeLessThan(p.rows);
					const key = `${c.x},${c.y}`;
					expect(seen.has(key)).toBe(false);
					seen.add(key);
					if (i > 0) {
						const prev = s.cells[i - 1];
						expect(Math.abs(c.x - prev.x) + Math.abs(c.y - prev.y)).toBe(1);
					}
				}
			}

			const solution = solve(p);
			expect(solution).not.toBeNull();
			expect(solution?.length).toBe(p.snakes.length);
			if (level >= 2) {
				expect(initiallyBlocked(p)).toBeGreaterThanOrEqual(1);
			}
		}
	});

	it('is fast even on the biggest grids', () => {
		const t = performance.now();
		for (let seed = 1; seed <= 100; seed++) generate(20, seeded(seed));
		expect(performance.now() - t).toBeLessThan(2000);
	});

	it('gives everyone the same level n', () => {
		expect(levelFor(5)).toEqual(levelFor(5));
		expect(levelFor(5)).not.toEqual(levelFor(6));
	});
});

describe('sampleSpine', () => {
	it('slides a bent snake smoothly along its own bends', () => {
		const snake = {
			id: 0,
			colour: 0,
			dir: 'E' as const,
			cells: [
				{ x: 1, y: 0 },
				{ x: 0, y: 0 },
				{ x: 0, y: 1 }
			]
		};
		expect(sampleSpine(snake, 0)).toEqual([
			{ x: 0.5, y: 1.5 },
			{ x: 0.5, y: 0.5 },
			{ x: 1.5, y: 0.5 }
		]);
		expect(sampleSpine(snake, 1)).toEqual([
			{ x: 0.5, y: 0.5 },
			{ x: 1.5, y: 0.5 },
			{ x: 2.5, y: 0.5 }
		]);
		expect(sampleSpine(snake, 0.5)).toEqual([
			{ x: 0.5, y: 1.0 },
			{ x: 0.5, y: 0.5 },
			{ x: 1.5, y: 0.5 },
			{ x: 2.0, y: 0.5 }
		]);
	});
});
