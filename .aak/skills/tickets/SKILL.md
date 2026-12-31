---
name: tickets
description: Cut the spec into small vertical slices a small model can finish.
---

# Tickets

`docs/tickets.json` is a list:

```json
[{"id": "T-001", "title": "Parse one record", "goal": "Observable outcome in one sentence",
  "requirements": ["R-001"], "files": ["src/parse.py"], "tests": ["tests/test_parse.py"],
  "test_cmd": "python -m pytest -q tests/test_parse.py", "depends": [],
  "priority": "P1", "complexity": "S", "phase": 1}]
```

- Each ticket is a thin end-to-end slice with its own new test file; finished test files are locked forever.
- Plan with the optional fields: `priority` (`P1` most important, `P2` default, `P3`), `complexity` (`S`, `M`, `L`), `phase` (integer; lower phases build first). The driver orders by `(phase, priority, id)` within each dependency level.
- **Phases enable parallel execution.** When `[enforcement] parallel = true` in aak.toml, tickets in the same phase with no shared files run concurrently in separate git worktrees. Use phases to group tickets that can be built independently: phase 1 for foundational work, phase 2 for features that depend on phase 1, etc. Within a phase, the driver detects file conflicts and only runs non-conflicting tickets together.
- **Complexity scales timeouts.** A ticket with `complexity: "L"` gets 2x the base agent timeout; `complexity: "M"` gets 1.5x. Size tickets honestly so the timeout matches the work.
- At most 5 files, named individually; aim for one or two and under about 150 new lines.
- **Atomicity is enforced.** The driver scores every ticket on files, requirements, goal length and complexity. A ticket that scores too high is rejected and you must split it. One ticket = one small, independently verifiable unit. If a ticket touches more than two files or more than two requirements, split it before writing it.
- Order by `depends` (earlier tickets only). Riskiest assumption first. Every requirement appears in some ticket.
- `goal` must be enough for someone who sees only this ticket, design.md and the code.
- To change a shared signature safely: add the new form, move callers, then remove the old one, in separate tickets.
- Before building any ticket, the driver runs a **think** step: you must write `docs/think/<T-xxx>.md` analysing the ticket (Understanding, Approach, Risks, Test strategy, Done when) before writing any code. The driver validates it deterministically. Think harder on hard tickets; the gate rejects thin analysis.
