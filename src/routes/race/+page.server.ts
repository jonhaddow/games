import { boardByKey } from '#lib/games.ts';
import { standings } from '#lib/server/scores.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => ({
	me: locals.profile
		? (await standings(locals.db, boardByKey('race')!, locals.profile.id)).me
		: null
});
