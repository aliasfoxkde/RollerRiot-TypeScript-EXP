# AGENTS.md — Roller Riot build instructions

You are building Roller Riot, a 5v5 browser arena roller-derby game.

## Stack

- TypeScript (strict mode, no `any`)
- Vite for bundling
- Canvas 2D for rendering
- vitest for testing
- eslint for linting

## Architecture rules

1. `src/sim/` is pure logic. No DOM, no Date, no Math.random, no imports from view or ai.
2. `src/ai/` reads sim state, returns commands. Never mutates sim state.
3. `src/view/` reads sim state, handles DOM/input. Never mutates sim state.
4. Only `src/view/main.ts` calls `engine.step()`.
5. All tuning constants live in `src/sim/config.ts`. No magic numbers elsewhere.
6. Determinism: seeded RNG injected into MatchEngine. Same seed + commands = identical replay.

## Code style

- Strict TypeScript. `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`.
- No `any` types. Use `unknown` and narrow.
- No console.log in production code. console.warn/error only for genuine errors.
- Prefer `const` over `let`. Prefer early returns over nested ifs.
- One responsibility per module. Small interface, large implementation.

## Testing

- Tests go in `tests/` mirroring `src/` structure.
- Test public behavior, not internals.
- Every test must assert something a wrong implementation would fail.
- No skipped tests, no `.only`, no `expect(true).toBe(true)`.
- Sim tests run in node environment (no DOM).

## What not to do

- Do not add dependencies without strong reason.
- Do not use WebGL — Canvas 2D is sufficient.
- Do not add online features, accounts, or progression.
- Do not write tests that confirm what the code does — write tests that would catch a bug.
- Do not claim success without running the tests.