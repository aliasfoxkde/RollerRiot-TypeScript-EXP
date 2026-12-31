---
name: grill
description: Autonomous intake that closes every gap before anything is built.
---

# Grill

Map the idea as a tree of decisions. Work autonomously: make conservative, reversible choices for each gap and record them. The human reviews after completion, not during.

## Autonomous mode (default)

- Look facts up yourself (files, `docs/tools.md`, the web). Make decisions yourself.
- Cover: the problem and who has it; the three things it must do; what it must not do; platforms, language, hosting; data and privacy; accounts and secrets; budget and licences; how success will be judged; software to learn from and what permission exists to inspect it.
- Challenge vague words ("fast", "simple", "secure") until each has a number or an observable behaviour.
- Use one name per concept. Record names in `docs/glossary.md`, and hard-to-reverse choices in `docs/adr/NNNN-title.md`, as they are settled.
- Anything secret stays out of files. Record the environment variable name only.
- For each gap or ambiguity: take the conservative, reversible choice and list it under `## Assumptions`.

## Interview mode (opt-in with `--interview`)

If the human is available and wants to be involved: ask in rounds. A round holds every question whose prerequisites are already settled. Number each, give your recommended answer, and word it so "yes" accepts it. Wait for answers.

## Output

`docs/intake.md` needs these `## ` sections, all non-empty: Goal, Users, Must have, Out of scope, Stack and platforms, Constraints, Definition of done, References and permissions, Decisions, Assumptions. No "TBD" or "OPEN:". Write "none" when there is nothing.
