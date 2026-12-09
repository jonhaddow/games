import { error } from '@sveltejs/kit';
import { gameByKey } from '#lib/games.ts';
import { recordPlay } from '#lib/server/plays.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ params, locals }) => {
	const game = gameByKey(params.game);
	if (!game) error(404, 'No such game');
	await recordPlay(locals.db, game.key);
	return new Response(null, { status: 204 });
};
