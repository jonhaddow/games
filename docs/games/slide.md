# Slide Sort (`/slide`)

- `src/lib/slide/slide.ts` is the rules: pure and unit tested. The day's puzzle is seeded from the date (`puzzleFor`), mixed up by `PAR` slides that each change something, so par can always be met.
- Its board is daily (above). The device's best for the day is in `localStorage` (`slide-best`, with the date). One slide per swipe.
- The e2e test solves it by undoing the mix that `puzzleFor` returns.
