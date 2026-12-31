---
name: spec
description: Turn the intake into numbered, testable requirements.
---

# Spec

Write requirements as:

```
- R-001: <one behaviour a user can observe>
  Accept: <given an input or state, the exact observable result>
```

One behaviour each. Include error cases, limits and empty states as their own requirements. Non-functional needs get a number and a command that measures it. Nothing that is under "Out of scope". No implementation detail.
