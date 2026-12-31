---
name: system-refine
description: Improve the system (skills, gates, engine) based on feedback patterns.
---

# System Refine

Analyze feedback patterns and suggest improvements to the system itself: skills, gates, and engine.

## Workflow

1. **Analyze reflections**: Load `docs/reflections.jsonl` and identify patterns.
2. **Categorize improvements**:
   - **Skill improvements**: Update skill instructions to prevent future issues.
   - **Gate improvements**: Add new gates or tighten existing ones.
   - **Engine improvements**: Optimize workflow based on patterns.
   - **Quality loop improvements**: Add new detectors or fixes.
3. **Propose changes**: For each pattern, propose a concrete change.
4. **Validate**: All changes must pass:
   - Selftest (19/19)
   - Dogfood (PASSED)
   - Redteam hill-climb (baseline green)
5. **Apply**: If validation passes, apply the change. Otherwise, document why not.

## Improvement categories

### Skill improvements
- Update skill instructions to be clearer or more specific.
- Add new sections to skills based on recurring feedback.
- Remove or simplify overly complex instructions.

### Gate improvements
- Add new gates to catch issues that slipped through.
- Tighten existing gates that were too permissive.
- Add canaries to prove gates can fail.

### Engine improvements
- Optimize workflow based on rejection patterns.
- Add new stages for recurring needs.
- Improve error messages and diagnostics.

### Quality loop improvements
- Add new detectors based on feedback categories.
- Add new fixes for common issues.
- Improve validation logic.

## Principles

- **Evidence-based**: Every improvement must cite the feedback or pattern that triggered it.
- **Conservative**: Make reversible changes. If unsure, propose but don't apply.
- **Validated**: All changes must pass the full test suite.
- **Incremental**: One improvement at a time. Keep gains, revert losses.

## Output

Write proposed improvements to `docs/system-improvements.jsonl`:
```json
{
  "timestamp": 1234567890,
  "category": "skill|gate|engine|quality",
  "target": "skills/implement/SKILL.md",
  "change": "Description of the change",
  "rationale": "Why this change is needed",
  "evidence": "Feedback or pattern that triggered this",
  "status": "proposed|applied|rejected",
  "validation": "How this was validated"
}
```
