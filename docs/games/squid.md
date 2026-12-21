# Squid Spells (`/squid`)

A drawing game for younger kids. `src/lib/squid/`: `gestures.ts` (shape recognition) and `progress.ts` (saves, levels, waves) are pure and unit tested; `game.ts` is the loop, `sprites.ts` draws everything, `audio.ts` synthesises the sounds. `Squid.svelte` is the page.

- Keep it for small kids: no reading needed, nothing scary, no losing in Chill. Watch frame rate on old tablets (no allocations in hot loops) and touch on iOS Safari.
- The save is in `localStorage` (`squid-spells-v1`). One board, `squid`: most friends in one Challenge game. Rows show as squids in the profile colour. Legacy board rows from the old standalone app were copied in as profiles `squid:<device>`, which a player can claim on the profile page.
- Its styles are scoped to the page (`:has(.squid)`). Its own manifest (`static/squid/`) makes it a separate home-screen app, landscape and full screen.
- In dev, `e2e/squid.spec.ts` reads `window.__squid.state`, and runs without race's software WebGL, which makes its fast-forwards too slow.
