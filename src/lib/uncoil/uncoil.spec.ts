import { describe, expect, it } from 'vitest';
import {
	bounds,
	generate,
	isSolved,
	levelFor,
	levelShape,
	slide,
	solve,
	type Puzzle
} from './uncoil.ts';
import { seeded } from '../random.ts';

describe('bounds, slide & solve', () => {
	const puzzle: Puzzle = {
		size: 5,
		exitRow: 2,
		par: 2,
		snakes: [
			{ id: 0, gold: true, colour: -1, axis: 'h', lane: 2, pos: 0, length: 2, facing: 1 },
			{ id: 1, colour: 0, axis: 'v', lane: 2, pos: 1, length: 2, facing: -1 }
		]
	};

	it('computes slide limits blocked by walls and other snakes', () => {
		expect(bounds(puzzle, 0)).toEqual({ min: 0, max: 0 });
		expect(bounds(puzzle, 1)).toEqual({ min: 0, max: 3 });
	});

	it('slides snakes within bounds and detects when the golden snake reaches the burrow', () => {
		expect(isSolved(puzzle)).toBe(false);
		const cleared = slide(puzzle, 1, 0);
		expect(bounds(cleared, 0)).toEqual({ min: 0, max: 3 });
		const won = slide(cleared, 0, 10);
		expect(won.snakes[0].pos).toBe(3);
		expect(isSolved(won)).toBe(true);
	});

	it('finds the exact shortest solution', () => {
		const moves = solve(puzzle);
		expect(moves).toHaveLength(2);
		let state = puzzle;
		for (const m of moves!) state = slide(state, m.snakeId, m.to);
		expect(isSolved(state)).toBe(true);
	});
});

describe('generate', () => {
	it('ramps up size and par with level', () => {
		expect(levelShape(1).size).toBe(5);
		expect(levelShape(3).size).toBe(6);
		expect(levelShape(10).minPar).toBeGreaterThan(levelShape(3).minPar);
	});

	it('makes valid, non-overlapping, solvable puzzles with exact par across levels 1..15', () => {
		for (let level = 1; level <= 15; level++) {
			const p = levelFor(level);
			expect(isSolved(p)).toBe(false);
			expect(p.snakes[0].gold).toBe(true);
			expect(p.snakes[0].axis).toBe('h');
			expect(p.snakes[0].lane).toBe(p.exitRow);

			// Check no overlaps and all in bounds.
			const seen = new Set<string>();
			for (const s of p.snakes) {
				expect(s.pos).toBeGreaterThanOrEqual(0);
				expect(s.pos + s.length).toBeLessThanOrEqual(p.size);
				for (let k = 0; k < s.length; k++) {
					const x = s.axis === 'h' ? s.pos + k : s.lane;
					const y = s.axis === 'h' ? s.lane : s.pos + k;
					const key = `${x},${y}`;
					expect(seen.has(key)).toBe(false);
					seen.add(key);
				}
			}

			const solution = solve(p);
			expect(solution).not.toBeNull();
			expect(solution!.length).toBe(p.par);
			expect(p.par).toBeGreaterThanOrEqual(3);
		}
	});

	it('repeats with the same seed and level', () => {
		expect(generate(4, seeded(12))).toEqual(generate(4, seeded(12)));
		expect(levelFor(5)).toEqual(levelFor(5));
		expect(levelFor(5)).not.toEqual(levelFor(6));
	});
});
