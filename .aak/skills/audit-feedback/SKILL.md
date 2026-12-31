---
name: audit-feedback
description: Process user feedback after audit and improve both project and system.
---

# Audit Feedback

Process user feedback after they audit the completed project. The goal is twofold:

1. **Fix the project**: Implement the feedback in the codebase.
2. **Improve the system**: Reflect on what could have been done better and extract lessons.

## Workflow

1. **Read feedback**: Load `docs/feedback.jsonl` (if it exists).
2. **Categorize**: For each feedback item, determine:
   - Is this a project issue (code, tests, docs)?
   - Is this a system issue (skill, gate, engine)?
   - What's the root cause?
3. **Fix project issues**: Implement fixes in the codebase.
4. **Reflect on system issues**: For each system issue:
   - What went wrong?
   - Why did it go wrong?
   - How can the system prevent this in the future?
5. **Extract lessons**: Write lessons to `docs/reflections.jsonl`.
6. **Suggest system improvements**: If a pattern emerges, suggest changes to skills, gates, or engine.

## Feedback format

Each line in `docs/feedback.jsonl`:
```json
{
  "timestamp": 1234567890,
  "ticket": "T-001",
  "category": "quality|performance|accuracy|security|etc",
  "severity": "critical|high|medium|low",
  "description": "User feedback description",
  "resolution": "How it was fixed (fill after fixing)",
  "lesson": "What could have been done better (fill after reflecting)",
  "system_improvement": "How to improve the system (fill after reflecting)"
}
```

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

- **Autonomous**: Process feedback without asking the human for clarification.
- **Conservative**: Make reversible changes. If unsure, document the assumption.
- **Systematic**: Look for patterns. One-off issues are fixed; patterns become system improvements.
- **Evidence-based**: Every reflection must cite the feedback or event that triggered it.
