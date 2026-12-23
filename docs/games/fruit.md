# Fruit Drop (`/fruit`)

- `src/lib/fruit/engine.ts` is the 2D circle-physics and merge simulation (11 fruit tiers from Cherry to Watermelon, combo scoring, double-watermelon pop, danger-line overflow timer): pure and unit tested.
- `draw.ts` renders the jar, expressive illustrated fruits, juice particles, and floating score popups on a canvas; `audio.ts` synthesises the Web Audio sound effects; `FruitDrop.svelte` is the page.
- Saves: `localStorage` `fruit-best` (high score, posted to the `fruit` board) and `fruit-sound` (`'off'` when muted).
