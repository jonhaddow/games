# Stack (`/stack`)

- `src/lib/stack/stacker.ts` is the rules (slicing, perfect drops, speed, sky colours): pure and unit tested, keep it that way. `Game.svelte` draws it on a canvas and runs the loop. Its look (sky, stencil type, slabs) is scoped to the component.
- The canvas loop keeps its state in plain variables, not `$state`: it changes every frame.
- The best on this device is kept in `localStorage` (`stack-best`), and goes on the board once a name is picked.
