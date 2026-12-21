# Uncoil (`/uncoil`)

- `src/lib/uncoil/uncoil.ts` is the rules (Rush Hour sliding snakes on a 5×5 or 6×6 grid, `bounds`, `slide`, exact BFS `solve` for par, seeded `levelFor`): pure and unit tested. `Uncoil.svelte` draws it in one SVG with direct pointer-drag sliding, Undo and Reset.
- Level n is seeded from n (`levelFor`), so it's the same for everyone. No clock: levels carry on where you left off (`localStorage` `uncoil-v2-best`), and the board is levels done.
- `e2e/uncoil.spec.ts` imports `levelFor` and `solve` to drag each snake to its solved position.
