# Robot Path (`/robot`)

- `src/lib/robot/robot.ts` is the rules (rolling, running a program, the fewest-moves search, levels): pure and unit tested. `Robot.svelte` is the page.
- Level n is seeded from n, so it's the same for everyone; `levelFor` retries layouts until `solve` gives the par `levelShape` wants. Tuning: `levelShape` (size, gems, par) and `starsFor`.
- Missing a gem never loses: the robot goes back to the start with the moves kept.
- The save is `localStorage` `robot-v1` (stars per level); the board is total stars.
