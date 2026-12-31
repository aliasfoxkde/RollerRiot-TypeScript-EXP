# Architecture (TypeScript web stack)

```
input ──> InputHandler ──> command ─┐
                                     v
          TeamAI (reads sim) ──> MatchEngine.step() ──> state + events ──> Renderer, HUD, Audio
```

| folder | may use | must not |
|---|---|---|
| `src/sim` | math, other sim modules, TeamAI from `MatchEngine.step` | DOM, Input, Date, Math.random, files |
| `src/ai` | reading the sim state | changing the sim |
| `src/view` | reading the sim, DOM, Input | changing the sim (only `main.ts` calls `step`) |

## Why

The entire game runs without a DOM, so it can be tested in seconds with vitest and replays identically from a seed. The sim layer is pure TypeScript — no imports from `view` or `ai`, no side effects.

## Coordinates

Sim uses `Vec2 { x: number, y: number }`. World is 2D top-down. Camera looks toward +y, so screen right is -x (same as the original).

## Order of one tick

kickoff or goal pause (return early) → AI commands, human overrides → movement → separation → walls → evade → push → pass → ball → pickup → zone hold → clock.

## Events

`play`, `pickup{id}`, `pass{id,target}`, `push{id,victim}`, `goal{team}`, `overtime`, `finished`. They are cleared at the start of each step, so the view reads them right after stepping.

## File map

```
src/sim/
  config.ts        # All tuning constants (arena size, speeds, cooldowns, scores)
  types.ts         # Vec2, SkaterState, BallState, MatchState, PlayerCommand, GameEvent
  arena.ts         # Arena geometry, wall collision, zone checks
  movement.ts      # Acceleration, carving, braking, boosting, separation
  collision.ts     # Skater-to-skater collision, push resolution
  ball.ts          # Ball state, pickup, pass, intercept, drop
  match.ts         # Match state machine: kickoff, play, goal pause, overtime, finished
  scoring.ts       # Zone hold timer, goal detection, score tracking
  engine.ts        # MatchEngine: owns state, runs tick order, emits events

src/ai/
  team-ai.ts       # TeamAI: reads sim state, returns PlayerCommand for each AI skater

src/view/
  renderer.ts      # Canvas 2D rendering: arena, skaters, ball, effects
  hud.ts           # Score plate, clock, hold bar, boost meter, minimap, role name
  input.ts         # Keyboard + gamepad input, produces PlayerCommand
  camera.ts        # Chase camera with fixed heading
  main.ts          # Entry point: creates engine, runs game loop, wires view

tests/
  sim/             # Pure simulation tests (no DOM)
  ai/              # AI behavior tests
```

## Determinism

- Seeded RNG (xorshift128 or similar) injected into MatchEngine constructor.
- No `Date.now()`, no `Math.random()`, no `performance.now()` in sim or ai.
- Fixed timestep: 60 ticks per second. The view interpolates but the sim is discrete.
- Same seed + same command sequence = identical match replay.

## Testing seams

- `MatchEngine` is constructed with a seed and optional config overrides.
- Tests create an engine, feed commands, step, and assert on state/events.
- AI tests run full matches with all-AI commands and check goal counts.
- No mocking of sim internals — test public behavior only.