---
name: loop-engineering
description: Design repeatable loops with a stop condition, a budget and evidence per iteration.
---

# Loop engineering

Use when work repeats: retries, sweeps over files, generate-and-check cycles, agent loops.

Every loop needs, written down before it runs:

- **Stop condition**: a check that is true when the loop is done, evaluated by code, not by feel.
- **Budget**: maximum iterations, and what happens when it is hit (report partial, do not spin).
- **Evidence per iteration**: one line per pass — what changed, what the check said. No iteration without evidence.
- **Progress rule**: an iteration that does not change the state is a failure of the loop, not a no-op. Two identical iterations in a row: stop and diagnose.

Design rules:

- Prefer a loop that shrinks the problem (split, filter, reduce) over one that retries the same action.
- Make each iteration idempotent: re-running it after an interruption must not double-apply.
- Log the loop's state outside the thing it loops over, so a crash cannot lose the count.
- The exit code of the loop is the exit code of its final check.