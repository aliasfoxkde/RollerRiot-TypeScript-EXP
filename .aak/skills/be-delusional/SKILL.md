---
name: be-delusional
description: >
  Push a ticket's goal by an order of magnitude without adding scope: name the
  tame ceiling, escalate on one axis (metric leap, radical subtraction, total
  systematization, or exhaustive proof), lock a hard invariant and an objective
  proof bar, then rewrite the goal. USE WHEN: the driver asks you to escalate a
  ticket. NOT FOR: routine edits, scope bloat, or conservative patches.
---

# Be delusional

Adapted from [Attention Heads' be-delusional](https://github.com/DannyMac180/skills/blob/main/be-delusional/SKILL.md),
inspired by Lauren Tan (@poteto): "your prompts should feel a little delusional."

Incremental goals get incremental work. "Make this a bit faster" gets a tweak;
"make this 100x faster" forces profiling, algorithmic redesign, and deleting
whole layers. Even landing a third of the way to a 100x goal beats a 20% goal —
as long as the aggressive target is locked to an unbreakable invariant and a
real verification bar.

## Delusional, not reckless

- **Push one axis by an order of magnitude; do not add scope.** Escalate speed,
  simplicity, coverage, reliability, cost, or rigor — never bolt on unrelated
  features or side quests.
- **Extreme target, ironclad invariant.** Every escalation pairs an unreasonable
  goal with a non-negotiable guardrail ("without breaking any existing behavior",
  "zero regressions on the test suite", "prove it or produce a counterexample").
  Without the guardrail it is vandalism; with it, it is a forcing function.
- **Concrete and falsifiable, never vague.** Ban "make it world-class" or
  "dramatically improve". Use numbers (`10x`, `100x`, `50%` deleted, `0`
  remaining), universal quantifiers (`every`, `all`), or formal criteria.

## Steps

Before rewriting, answer four questions concisely:

1. **The tame ceiling.** What modest improvement is the current goal implicitly
   settling for?
2. **The order-of-magnitude lever.** Choose the sharpest mode (or combine two):
   - `leap` — push a measurable metric (latency, throughput, memory, cost, build
     time, bundle size) far past what tuning can reach.
   - `subtraction` — delete 50%+ of the code, config, dependencies, or workflow
     steps while preserving every required behavior.
   - `systematization` — sweep the entire surface (every past bug, every
     endpoint, every config flag) into permanent automated checks or property
     tests instead of fixing one case.
   - `proof` — extract the implicit invariants and formally verify them, fuzz
     them, or surface concrete counterexamples instead of spot-checking.
3. **The hard invariant.** What must remain strictly true so the aggressive push
   cannot cheat by cutting corners, dropping edge cases, or breaking callers?
   In this harness the invariant is always: the locked tests and every gate keep
   passing, and no protected file changes.
4. **The proof bar.** What objective measurement, test run, diff stat, or
   counterexample search proves success? Name the **honest floor**: if the full
   target hits a real wall, what evidence proves the true ceiling so the run
   stops with a verified win instead of faking it.

## Output

Write `docs/escalations.json`: a JSON array with one entry per ticket in
`docs/tickets.json`, each shaped:

```json
{"id": "T-001", "mode": "leap", "target": "100x faster on the benchmark in docs/research.md",
 "invariant": "every locked test and gate still passes; no protected file changes",
 "proof": "the benchmark command in docs/research.md reports at least 10x the baseline"}
```

`target` must contain a concrete number or a universal quantifier. `invariant`
and `proof` must be non-empty. Change nothing else.