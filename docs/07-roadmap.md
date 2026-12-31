# Roadmap

Phases run in order. Do not start a phase until the previous gate is met.

| Phase | Outcome | Exit gate | Tickets |
|---|---|---|---|
| 0 Setup | Toolchain works, project builds, empty canvas renders. | `npm run build` succeeds, `npm test` passes with smoke test. | T-001..T-003 |
| 1 Movement | Skaters accelerate, carve, brake, boost, collide, stay in arena. No graphics. | All movement, arena, collision sim tests pass. | T-004..T-010 |
| 2 Ball and match | Possession, passing, pushing, scoring, clock, match flow. | A match can be won using scripted commands only. | T-011..T-018 |
| 3 AI | Ten AI skaters play a real game that produces goals. | `test_full_match` passes: six AI matches, >= 12 goals, <= 1 zero-zero. | T-019..T-023 |
| 4 Playable | Human plays a full match with placeholder shapes. First real milestone. | Keyboard and gamepad input work, HUD renders, match completes. | T-024..T-032 |
| 5 Look and feel | Comic cel-shaded style using code only. | Screenshots compared with docs/reference/, human accepts. | T-033..T-040 |
| 6 Polish | Audio, particles, screen shake, goal celebrations. | Human plays and confirms feel. | T-041..T-046 |
| 7 Release | Settings, onboarding, GitHub Pages deploy. | Game is playable at the Pages URL. | T-047..T-052 |

## Deliberately not planned

Online play, accounts, progression, store, campaign, multiple arenas, tricks beyond the evade spin, 3D rendering, physics engine.

## Stack decision record

**Chosen:** TypeScript + Vite + Canvas 2D + vitest + eslint.
**Rejected:** Unity (no editor installed, cannot build/test/deploy), Godot (attempt 1 failed, same model-written-tests problem), raw JS (no type safety for a 50-ticket build).
**Why:** The web stack is the only option that can be fully automated: tests run headlessly, lint is deterministic, build produces static files for GitHub Pages, and the hill-climb can measure every dimension.