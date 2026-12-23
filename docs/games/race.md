# Race (`/race`)

- three.js, loaded only on its page. `src/lib/race/`: `track.ts`, `terrain.ts`, `bike.ts`, `ai.ts`, `race.ts` and `tilt.ts` are pure and unit tested, so keep three.js out of them. `game.ts` runs the loop; `world.ts` and `models.ts` build the scene.
- Its styles are scoped to the page. The rules for `html`, `body` and its variables apply only while it's open (`:has(.race)`).
- The best lap lives in `localStorage` (`race:best-lap`, seconds) and goes on the board in milliseconds, on load and after each race.
- Conventions: heading h moves along (sin h, cos h) in x/z. Positive steer, lateral and lean are to the right, and positive curvature turns left.
- Tilt comes from `deviceorientation` relative to the screen orientation (`hooks.server.ts` allows the accelerometer and gyroscope). iOS needs `requestPermission` from a tap (Start).
- Aimed at young kids: arcade handling. Tuning: rival skills in `Game.setUp`, grip and speed in `bike.ts`. Keep ramps on straights with a flat or uphill landing.
- Testing: headless Chromium renders WebGL in software (swiftshader, deviceScaleFactor 1, landscape in `race.spec.ts`). To test a lap, step `game.update(1/60)` from `page.evaluate`.
