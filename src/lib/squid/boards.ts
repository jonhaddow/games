// Squid's board, from the games' score API: most friends in one Challenge
// game. The start screen fetches the board and posts this device's best only
// when the player has picked a name and beaten what the server already has.

export type Row = { name: string; colour: string; value: number; me: boolean };

export type BoardReply = {
	rows: Row[];
	me: { rank: number; value: number } | null;
};

/** Fetches the board, posting a new best when given. Returns null offline. */
export async function syncBoard(best: number | null): Promise<BoardReply | null> {
	try {
		const res = await fetch(
			'/api/scores/squid',
			best && best > 0
				? {
						method: 'POST',
						headers: { 'content-type': 'application/json' },
						body: JSON.stringify({ value: best })
					}
				: {}
		);
		if (!res.ok) return null;
		return (await res.json()) as BoardReply;
	} catch {
		return null;
	}
}
