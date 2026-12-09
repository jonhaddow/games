import { asc } from 'drizzle-orm';
import { beforeEach, describe, expect, it } from 'vitest';
import { play } from './db/schema.ts';
import type { DB } from './db/index.ts';
import { recordPlay } from './plays.ts';
import { testDb } from './test-db.ts';

let db: DB;

beforeEach(async () => {
	db = await testDb();
});

describe('recordPlay', () => {
	it('increments the count per game and London day', async () => {
		const day1 = new Date('2026-07-10T22:30:00Z'); // 23:30 BST (2026-07-10)
		const day2 = new Date('2026-07-10T23:30:00Z'); // 00:30 BST (2026-07-11)

		await recordPlay(db, 'stack', day1);
		await recordPlay(db, 'stack', day1);
		await recordPlay(db, 'crops', day1);
		await recordPlay(db, 'stack', day2);

		const rows = await db.select().from(play).orderBy(asc(play.game), asc(play.day));
		expect(rows).toEqual([
			{ game: 'crops', day: '2026-07-10', count: 1 },
			{ game: 'stack', day: '2026-07-10', count: 2 },
			{ game: 'stack', day: '2026-07-11', count: 1 }
		]);
	});
});
