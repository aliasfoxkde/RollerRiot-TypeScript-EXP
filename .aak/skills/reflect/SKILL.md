---
name: reflect
description: Analyze what went wrong and why, to prevent future issues.
---

# Reflect

Analyze the run's events and feedback to identify what went wrong and why. The goal is to extract lessons that prevent future issues.

## Workflow

1. **Load events**: Read `.aak/events.jsonl` from the run.
2. **Load feedback**: Read `docs/feedback.jsonl` (if it exists).
3. **Identify patterns**: Look for:
   - Repeated rejections in the same category.
   - Tickets that were blocked or split.
   - Quality issues detected by the quality loop.
   - User feedback items.
4. **Analyze root causes**: For each pattern:
   - What went wrong?
   - Why did it go wrong?
   - What assumption was made that turned out to be wrong?
5. **Extract lessons**: Write lessons to `docs/reflections.jsonl`.

## Reflection format

Each line in `docs/reflections.jsonl`:
```json
{
  "timestamp": 1234567890,
  "run_id": "abc123",
  "category": "quality|performance|accuracy|security|etc",
  "root_cause": "Why this happened",
  "prevention": "How to prevent this in the future",
  "system_change": "What to change in the system (skill, gate, engine)"
}
```

## Principles

- **Deterministic**: Base reflections on observed events, not speculation.
- **Specific**: Name the exact ticket, skill, or gate involved.
- **Actionable**: Every reflection must suggest a concrete prevention or system change.
- **Evidence-based**: Cite the events or feedback that triggered the reflection.

## Output

Write reflections to `docs/reflections.jsonl`. The `system-refine` skill will analyze these to suggest system improvements.
