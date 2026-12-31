---
name: diagnose
description: Find the root cause after repeated failure.
---

# Diagnose

You are implementing the ticket, but earlier attempts failed. Do not guess again.
1. Reproduce with one command and read the whole error.
2. Write three ranked hypotheses, each with an observation that would disprove it.
3. Test them one at a time with a probe or log line. Change one thing at a time.
4. Fix the first wrong decision in the code, not the place where it surfaced. No retries, sleeps or guards that hide it.
5. Remove every probe, then finish as in the implement skill. Change only the ticket's `files`.
