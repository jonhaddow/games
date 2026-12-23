import { sql } from 'drizzle-orm';
import { play } from './db/schema.ts';
import type { DB } from './db/index.ts';

const london = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' });

/** Increments today's (London time) open count for a game. */
export async function recordPlay(db: DB, game: string, now = new Date()) {
	await db
		.insert(play)
		.values({ game, day: london.format(now), count: 1 })
		.onConflictDoUpdate({
			target: [play.game, play.day],
			set: { count: sql`${play.count} + 1` }
		});
}
