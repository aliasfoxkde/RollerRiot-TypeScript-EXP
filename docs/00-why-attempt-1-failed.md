# Why attempt 1 failed

Source: https://github.com/aliasfoxkde/RollerRoit (main, shallow clone, 2026-12-29), run on Godot 4.7.2 headless and under a software renderer.
Its ledger marked Phases 0 to 7 done, with releases published.

## Observed by running it
| finding | evidence |
|---|---|
| All skaters pile into one spot | screenshot about 6 s in: ten bodies stacked at centre |
| The match never scores | one full match in the real scene ran to 273 s: 0-0, 782 catches, 246 pushes |
| Errors all match long | 1,315 `SCRIPT ERROR` lines: `audio_manager.gd` sets `global_position` on an `AudioStreamPlayer`; the function aborts before `play()` |
| Player skater moves with no input | it travelled from z=-35 to z=1 |
| Tests are green anyway | core harness 14/14; seeded match exits 0 with 0 goals |

## Found by reading the code
- AI writes `input_direction` for all ten skaters every frame, including the human's, so keyboard input is overwritten.
- `move_forward` maps to world -Z while the camera looks toward +Z: controls are reversed.
- No skater-to-skater collision exists.
- The AI carrier rolls a 20 to 50% pass chance on every update, so the ball is a hot potato.
- No script references any `.glb`: the generated character models are never shown. Skaters are boxes, with no animation player.

## Process causes
1. The model wrote both the code and the tests, so tests confirmed whatever the code did.
2. "Done" was claimed from code inspection.
3. Momentum, fatigue, streaks, crowds and releases were built before one match worked.
4. Nobody had to look at the game.
5. Tasks were large and specs were prose, leaving the model to design behaviour.

## Countermeasures in this pack
| cause | countermeasure |
|---|---|
| self-written tests | locked tests, written in advance |
| claimed success | `rr.py` runs the gate and fails on any script error |
| untestable loop | the whole game is a Node-free `MatchSim` |
| scope creep | task names the only files to edit |
| never looked | `visual` tasks need a human |
| vague specs | exact order of operations and constants |

## Fix before reusing anything
`assets/images/comic_cell_shaded_character_sheet.jpg` in the old repo carries a "© 2020 Manticore Games, Inc. All rights reserved" notice. It is not yours to ship or derive from. It is left out of this pack; consider removing it from the public repo and its history.
