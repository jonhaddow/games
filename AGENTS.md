# Games

The family games app at https://games.app.haddow.me: a home screen of games, one profile (name and colour, no sign-in) and leaderboards. Each game is a page here.

## Worth knowing

- `src/lib/games.ts` lists the games and their boards (each board's `key` is its scores' key and URL). Adding a game or board starts there. Tile icons are in `static/icons/`.
- A profile is a random id in the `games-profile` cookie (HttpOnly, host-only). The profile page lists everyone to claim a name ("That's me") on another device; anyone can claim anyone (fine for a household).
- Games post scores with `postScore` (`src/lib/scores.ts`) to `/api/scores/<game>`. `best` keeps one row per player per game. Post the device's best whenever it's shown so pre-profile scores still count.
- A board with `daily: true` resets each day (London time): scores are stored under `<key>:<date>` (`scoreKey`), picked by the server; client just posts to `/api/scores/<key>`.
- Scores are trusted from the client (household games); only sanity limits apply.
- `e2e/fixtures.sql` seeds Sam and Kim; e2e tests rely on them.
- Every game's menu and end screens show `GamesButton` (`src/lib/components/`), never mid-play. With `ownApp` (Squid, Crops) it hides when installed as its own app.
- No secrets, no Tailwind.
- Squid and Crops install as standalone home-screen apps: manifests/icons in `static/<game>/`, head tags in `+layout.svelte` (`APPS`). Each registers `src/service-worker/` via `keepOffline` (`src/lib/offline.ts`) with its own scope (network-first page, caches loaded assets).
- Viewport, manifest and home-screen tags live in `+layout.svelte`, not `app.html`.
- Play counts (hidden from UI): `+layout.svelte` posts to `/api/plays/<game>` on `afterNavigate`, incrementing `(game, day)` in `games_play` (London date). Query: `wrangler d1 execute household --remote --command "SELECT game, SUM(count) AS plays, MAX(day) AS last_day FROM games_play GROUP BY game ORDER BY plays DESC"`.
- Planned features: `docs/roadmap.md`.

## Per-game notes

Read only the doc for the game you're changing:

| Route     | Game           | `localStorage`    | Notes                                        |
| --------- | -------------- | ----------------- | -------------------------------------------- |
| `/stack`  | Stack          | `stack-best`      | [docs/games/stack.md](docs/games/stack.md)   |
| `/race`   | Race           | `race:best-lap`   | [docs/games/race.md](docs/games/race.md)     |
| `/squid`  | Squid Spells   | `squid-spells-v1` | [docs/games/squid.md](docs/games/squid.md)   |
| `/crops`  | Crops          | `crops-farm`      | [docs/games/crops.md](docs/games/crops.md)   |
| `/pipes`  | Pipes          | `pipes-best`      | [docs/games/pipes.md](docs/games/pipes.md)   |
| `/slide`  | Slide Sort     | `slide-best`      | [docs/games/slide.md](docs/games/slide.md)   |
| `/robot`  | Robot Path     | `robot-v1`        | [docs/games/robot.md](docs/games/robot.md)   |
| `/garden` | Garden Defence | `garden-best`     | [docs/games/garden.md](docs/games/garden.md) |
| `/uncoil` | Uncoil         | `uncoil-v2-best`  | [docs/games/uncoil.md](docs/games/uncoil.md) |
| `/tidy`   | Tidy Room      | `tidy-best`       | [docs/games/tidy.md](docs/games/tidy.md)     |
