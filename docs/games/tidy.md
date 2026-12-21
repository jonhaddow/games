# Tidy Room (`/tidy`)

- `src/lib/tidy/tidy.ts` is the rules (pile layout, `coverDepths`, `pickItem`, `useHint`, `useUndo`, seeded `levelFor`): pure and unit tested. `audio.ts` synthesises the sound effects; `ItemArt.svelte` and `RoomBackdrop.svelte` draw the SVG art; `Tidy.svelte` is the page.
- Levels are seeded from the room number (`levelFor`). Uncovered items go straight into matching active baskets or onto the 7-slot tray; filling the tray loses the round.
- Saves: `localStorage` `tidy-best` (rooms tidied, posted to the `tidy` board) and `tidy-sound` (`'off'` when muted).
