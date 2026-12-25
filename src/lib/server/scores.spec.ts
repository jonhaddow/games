import { and, eq } from 'drizzle-orm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { testDb } from './test-db.ts';
import { boardByKey } from '../games.ts';
import { best } from './db/schema.ts';
import { TOP, myBests, standings, submit, validScore } from './scores.ts';
import { saveProfile } from './profiles.ts';
import type { DB } from './db/index.ts';

const stack = boardByKey('stack')!;
const race = boardByKey('race')!;

let db: DB;
let alex: string;
let sam: string;

async function bestRow(game: string, profileId: string) {
	const [row] = await db
		.select({ value: best.value, at: best.at })
		.from(best)
		.where(and(eq(best.game, game), eq(best.profileId, profileId)));
	return row;
}

beforeEach(async () => {
	db = await testDb();
	alex = (await saveProfile(db, null, 'Alex', '#3a86ff'))!;
	sam = (await saveProfile(db, null, 'Sam', '#ff5a5f'))!;
});

describe('submit', () => {
	it('keeps the highest score where higher is better', async () => {
		const t1 = new Date('2026-01-01T10:00:00Z');
		const t2 = new Date('2026-01-01T11:00:00Z');
		const t3 = new Date('2026-01-01T12:00:00Z');
		const t4 = new Date('2026-01-01T13:00:00Z');

		await submit(db, stack, alex, 12, t1);
		await submit(db, stack, alex, 7, t2);
		await submit(db, stack, alex, 12, t3);
		expect(await bestRow('stack', alex)).toEqual({ value: 12, at: t1.toISOString() });

		await submit(db, stack, alex, 20, t4);
		expect(await bestRow('stack', alex)).toEqual({ value: 20, at: t4.toISOString() });
	});

	it('keeps the lowest where lower is better', async () => {
		const t1 = new Date('2026-01-01T10:00:00Z');
		const t2 = new Date('2026-01-01T11:00:00Z');
		const t3 = new Date('2026-01-01T12:00:00Z');
		const t4 = new Date('2026-01-01T13:00:00Z');

		await submit(db, race, alex, 75_000, t1);
		await submit(db, race, alex, 80_000, t2);
		await submit(db, race, alex, 75_000, t3);
		expect(await bestRow('race', alex)).toEqual({ value: 75_000, at: t1.toISOString() });

		await submit(db, race, alex, 70_000, t4);
		expect(await bestRow('race', alex)).toEqual({ value: 70_000, at: t4.toISOString() });
		expect(await myBests(db, alex)).toEqual({ race: 70_000 });
	});
});

describe('standings', () => {
	it('ranks the board each way and marks the player', async () => {
		await submit(db, stack, alex, 12);
		await submit(db, stack, sam, 30);
		const s = await standings(db, stack, alex);
		expect(s.rows.map((r) => [r.name, r.value, r.me])).toEqual([
			['Sam', 30, false],
			['Alex', 12, true]
		]);
		expect(s.me).toEqual({ rank: 2, value: 12 });

		await submit(db, race, alex, 70_000);
		await submit(db, race, sam, 90_000);
		expect((await standings(db, race, sam)).me).toEqual({ rank: 2, value: 90_000 });
	});

	it('shows renamed players under their new name', async () => {
		await submit(db, stack, alex, 12);
		await saveProfile(db, alex, 'Lex', '#ffffff');
		expect((await standings(db, stack, null)).rows[0]).toMatchObject({
			name: 'Lex',
			colour: '#ffffff',
			me: false
		});
	});

	it('skips extra queries for top players and matches tie ranks', async () => {
		const pat = (await saveProfile(db, null, 'Pat', '#2ec4b6'))!;
		await submit(db, stack, sam, 30);
		await submit(db, stack, alex, 20, new Date('2026-01-01T10:00:00Z'));
		await submit(db, stack, pat, 20, new Date('2026-01-01T11:00:00Z'));

		const select = vi.spyOn(db, 'select');
		const s = await standings(db, stack, pat);
		expect(s.me).toEqual({ rank: 2, value: 20 });
		expect(select).toHaveBeenCalledTimes(1);

		// Same tie handling on a lower-is-better board.
		await submit(db, race, sam, 60_000);
		await submit(db, race, alex, 70_000, new Date('2026-01-01T10:00:00Z'));
		await submit(db, race, pat, 70_000, new Date('2026-01-01T11:00:00Z'));
		select.mockClear();
		expect((await standings(db, race, pat)).me).toEqual({ rank: 2, value: 70_000 });
		expect(select).toHaveBeenCalledTimes(1);
	});

	it('falls back to querying rank for players outside the top 20', async () => {
		for (let i = 0; i < TOP; i++) {
			const id = (await saveProfile(db, null, `P${i}`, '#000000'))!;
			await submit(db, stack, id, 100 + i);
		}
		await submit(db, stack, alex, 50);

		const select = vi.spyOn(db, 'select');
		const s = await standings(db, stack, alex);
		expect(s.rows).toHaveLength(TOP);
		expect(s.me).toEqual({ rank: TOP + 1, value: 50 });
		expect(select).toHaveBeenCalledTimes(3);
	});
});

it('accepts only sane whole scores', () => {
	expect(validScore(stack, 5)).toBe(true);
	expect(validScore(stack, 0)).toBe(false);
	expect(validScore(stack, 2.5)).toBe(false);
	expect(validScore(stack, '5')).toBe(false);
	expect(validScore(stack, 1e9)).toBe(false);
});
