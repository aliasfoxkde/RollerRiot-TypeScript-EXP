# Roller Riot — Browser Arena Derby Game

## What it is

A fast 5v5 arena roller-derby brawler that runs in the browser. One human player controls the Riot team jammer; four AI teammates and five AI opponents fill the rest. Matches are 180 seconds, first to 5 goals wins, with 90-second overtime then draw.

## Why a web stack, not Unity

The original attempt (Godot) failed because the model wrote both code and tests, claimed success without running, and never looked at the game. This rebuild uses TypeScript + Vite + HTML5 Canvas because:

1. **It actually runs.** No Unity editor is installed on this machine. A web game builds, tests, and deploys with npm alone.
2. **It is testable.** vitest runs the full simulation headlessly in seconds. The sim layer is pure TypeScript with zero DOM dependencies.
3. **It deploys to GitHub Pages.** Static build, no server needed. The game is playable at a URL.
4. **It is measurable.** Test pass rate, lint cleanliness, type safety, and bundle size are all deterministic numbers the hill-climb can optimize.

The architecture mirrors what a Unity project would use: sim (pure rules) → ai (reads sim, returns commands) → view (reads sim, draws, reads input). The sim runs identically in tests and in the browser.

## Core gameplay

- **Arena:** 30m x 50m flat oval with walls. Two scoring zones at opposite ends.
- **Teams:** Riot (pink #FF2E91, human team, attacks +y) vs Blitz (lime #B7F52B).
- **Roles:** Jammer, Enforcer, Playmaker, Blocker, Flex — each skater has one.
- **Ball:** One ball. Pick up by proximity. Pass by aiming. Intercept by opponents in the lane.
- **Scoring:** Carry the ball inside your target zone for 2.5 unbroken seconds.
- **Mechanics:** Push (hit opponent), Evade (0.4s immunity), Pass (aim along steering), Guard (first hit breaks guard, second knocks ball loose), Boost (speed burst), Brake (decelerate), Carve (turn).
- **Match flow:** 3s kickoff freeze → play → goal pause → resume. First to 5 or most goals at 180s. Tie → 90s overtime, next goal wins, then draw.

## Technical requirements

- **Performance:** 60 FPS on integrated graphics. Sim step under 1ms for 10 skaters.
- **Determinism:** Seeded RNG. Same seed + same inputs = identical match. No Date.now(), no Math.random() in sim.
- **Input:** Keyboard (WASD/arrows + space/shift/ctrl) and gamepad.
- **Rendering:** Canvas 2D. Cel-shaded look with bold outlines, flat colors, comic-book energy.
- **HUD:** Score/clock plate top-center, hold bar right, boost bottom-center, minimap bottom-right, role name bottom-left.
- **Audio:** Procedural or sourced SFX for push, goal, pickup, whistle. No music dependency.
- **Browser target:** Chrome, Firefox, Safari. No WebGL required (Canvas 2D is sufficient for 2D game).

## Success metrics

| Metric | Target | How measured |
|---|---|---|
| Test pass rate | 100% | `npm test` exit 0 |
| Lint warnings | 0 | `npm run lint` exit 0 |
| Type errors | 0 | `npm run typecheck` exit 0 |
| Sim step time | < 1ms | Benchmark in test |
| Bundle size | < 500KB gzipped | `vite build` output |
| AI match goals | >= 12 in 6 matches | Seeded AI-only match test |
| No 0-0 matches | <= 1 of 6 | Seeded AI-only match test |
| Frame rate | 60 FPS | Manual browser check |
| First paint | < 2s | Browser dev tools |

## Out of scope

Online play, accounts, progression, store, campaign, multiple arenas, momentum/fatigue/streak systems, 3D rendering, physics engine, networking.

## Reference material

- `docs/reference/` — concept art from the original attempt (mood references only)
- `docs/00-why-attempt-1-failed.md` — failure analysis of the Godot attempt
- `docs/01-product.md` through `docs/07-roadmap.md` — product docs from the original attempt
- The original Godot repo: https://github.com/aliasfoxkde/RollerRoit (read-only reference)

## Licensing

Every outside file gets a row in `assets/LICENSES.md`. Never use another company's art, characters, or logos. The `comic_cell_shaded_character_sheet.jpg` from the old repo carries a Manticore Games copyright and must NOT be shipped or derived from.