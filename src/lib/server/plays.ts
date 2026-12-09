import { sql } from 'drizzle-orm';
import { today } from '../games.ts';
import { play } from './db/schema.ts';
import type { DB } from './db/index.ts';

/** Increments today's (London time) open count for a game. */
export async function recordPlay(db: DB, game: string, now = new Date()) {
	await db
		.insert(play)
		.values({ game, day: today(now), count: 1 })
		.onConflictDoUpdate({
			target: [play.game, play.day],
			set: { count: sql`${play.count} + 1` }
		});
}
