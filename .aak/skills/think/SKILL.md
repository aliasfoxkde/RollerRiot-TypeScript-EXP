---
name: think
description: Analyse a ticket before writing any code. Forces hard thinking on hard tasks.
---

# Think

Before you write a single line of code for a ticket, write `docs/think/<T-xxx>.md`.
The driver validates this file deterministically and rejects thin or missing analysis.
A lazy model skips this step and jumps to code; that is exactly what the gate catches.

## Required sections

Every section must be present and must contain real substance (at least 8 words each).
One-word filler is rejected.

```markdown
## Understanding
What is this ticket actually asking for? Restate the goal in your own words.
What does the existing code do? What is the observable outcome when done?

## Approach
How will you implement it? Name the functions, the data flow, the edge cases.
Why this approach and not another? What is the simplest thing that works?

## Risks
What could go wrong? What assumptions are you making? What is the hardest part?
If this ticket is hard, say why and how you will attack the hard part first.

## Test strategy
What tests prove this works? What are the boundary cases? What would a lazy
implementation get wrong that your tests would catch?

## Done when
The concrete, observable condition that means this ticket is finished.
Not "it works" — name the command, the output, the behaviour.
```

## Think harder on hard tickets

If the ticket is complex (many files, many requirements, unfamiliar domain,
subtle concurrency or state), the Approach and Risks sections must be deeper.
A hard ticket answered with one sentence per section is a rejection.

The driver scores your analysis. Write enough to prove you understood the problem,
not enough to pass a word count. The gate is a floor, not a target.
