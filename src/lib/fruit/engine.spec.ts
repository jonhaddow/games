import { describe, expect, it } from 'vitest';
import {
	DANGER_Y,
	FRUITS,
	JAR_H,
	JAR_W,
	MAX_TIER,
	OVERFLOW_LIMIT,
	WATERMELON_BONUS,
	clampAimX,
	createWorld,
	dropFruit,
	setAim,
	stepWorld
} from './engine.ts';

const fixedRng =
	(v = 0) =>
	() =>
		v;

describe('Fruit Drop engine', () => {
	it('clamps aim inside the jar walls for each fruit radius', () => {
		expect(clampAimX(-50, 0)).toBeGreaterThanOrEqual(FRUITS[0].radius);
		expect(clampAimX(JAR_W + 50, 4)).toBeLessThanOrEqual(JAR_W - FRUITS[4].radius);
	});

	it('drops a fruit, enforces cooldown, and lands on the jar floor', () => {
		const w = createWorld(fixedRng(0));
		setAim(w, 180);
		const first = dropFruit(w, fixedRng(0.5));
		expect(first).not.toBeNull();
		expect(dropFruit(w, fixedRng(0.5))).toBeNull();

		for (let i = 0; i < 90; i++) stepWorld(w, 1 / 60);
		expect(w.bodies).toHaveLength(1);
		const b = w.bodies[0];
		expect(b.y + FRUITS[b.tier].radius).toBeCloseTo(JAR_H, 0);
		expect(w.cooldown).toBe(0);
	});

	it('merges two touching fruits of the same tier into the next tier and awards points', () => {
		const w = createWorld(fixedRng(0));
		const r = FRUITS[0].radius;
		w.bodies.push(
			{
				id: 1,
				tier: 0,
				x: 180 - r * 0.8,
				y: JAR_H - r,
				vx: 0,
				vy: 0,
				angle: 0,
				va: 0,
				age: 1,
				pop: 0
			},
			{
				id: 2,
				tier: 0,
				x: 180 + r * 0.8,
				y: JAR_H - r,
				vx: 0,
				vy: 0,
				angle: 0,
				va: 0,
				age: 1,
				pop: 0
			}
		);
		const ev = stepWorld(w, 1 / 60);
		expect(ev.merges).toHaveLength(1);
		expect(ev.merges[0]).toMatchObject({
			tier: 1,
			points: FRUITS[1].points,
			combo: 1,
			watermelonPop: false
		});
		expect(w.bodies).toHaveLength(1);
		expect(w.bodies[0].tier).toBe(1);
		expect(w.score).toBe(FRUITS[1].points);
	});

	it('pops two touching watermelons for a bonus instead of overflowing tier bounds', () => {
		const w = createWorld(fixedRng(0));
		const r = FRUITS[MAX_TIER].radius;
		w.bodies.push(
			{
				id: 1,
				tier: MAX_TIER,
				x: 150,
				y: JAR_H - r,
				vx: 0,
				vy: 0,
				angle: 0,
				va: 0,
				age: 1,
				pop: 0
			},
			{ id: 2, tier: MAX_TIER, x: 210, y: JAR_H - r, vx: 0, vy: 0, angle: 0, va: 0, age: 1, pop: 0 }
		);
		const ev = stepWorld(w, 1 / 60);
		expect(ev.merges).toHaveLength(1);
		expect(ev.merges[0]).toMatchObject({ watermelonPop: true, points: WATERMELON_BONUS });
		expect(w.bodies).toHaveLength(0);
		expect(w.score).toBe(WATERMELON_BONUS);
	});

	it('ends the game when a settled fruit stays above the danger line', () => {
		const w = createWorld(fixedRng(0));
		const r = FRUITS[6].radius;
		// Fill vertically so the top fruit rests above DANGER_Y
		w.bodies.push(
			{
				id: 1,
				tier: 9,
				x: 180,
				y: JAR_H - FRUITS[9].radius,
				vx: 0,
				vy: 0,
				angle: 0,
				va: 0,
				age: 2,
				pop: 0
			},
			{
				id: 2,
				tier: 8,
				x: 180,
				y: JAR_H - FRUITS[9].radius * 2 - FRUITS[8].radius,
				vx: 0,
				vy: 0,
				angle: 0,
				va: 0,
				age: 2,
				pop: 0
			},
			{ id: 3, tier: 6, x: 180, y: DANGER_Y, vx: 0, vy: 0, angle: 0, va: 0, age: 2, pop: 0 }
		);
		// Step just past OVERFLOW_LIMIT
		const steps = Math.ceil((OVERFLOW_LIMIT + 0.5) * 60);
		for (let i = 0; i < steps && !w.over; i++) stepWorld(w, 1 / 60);
		expect(w.over).toBe(true);
		expect(r).toBeGreaterThan(0);
	});
});
