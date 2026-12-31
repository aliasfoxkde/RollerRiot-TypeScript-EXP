# Testing and "done"

## Test commands

```bash
npm test              # Run all vitest tests (headless, no DOM)
npm run lint          # ESLint with zero warnings allowed
npm run typecheck     # tsc --noEmit with strict mode
npm run build         # Production build (tsc + vite)
```

## What tests prove

1. **Sim correctness:** Movement, collision, ball physics, scoring, match flow — all deterministic.
2. **AI competence:** Six seeded AI-only matches produce >= 12 total goals, at most one 0-0.
3. **Determinism:** Same seed + same commands = identical state after N steps.
4. **No regressions:** Every finished ticket's tests stay green.

## What tests cannot prove

Fun, readability, feel, looks, sound, real gamepads, browser compatibility. Those are visual/manual tasks: a human runs the game in a browser.

## AAK gates

The `aak.gates.toml` defines:
- **lint gate:** `npm run lint` — must pass with zero warnings.
- **test gate:** `npm test` — must pass with all tests green.

Canary files prove the gates can fail:
- Lint canary: a file with unused variables or `any` types.
- Test canary: a test that asserts a false condition.

## Commit convention

One ticket per commit: `T-003: Push, guard and evade mechanics`.

## Locked tests

Once a ticket's tests pass, they are locked. Later tickets may not modify them. The AAK harness enforces this via `state.locked`.