---
name: code-review
description: Fresh-eyes review of one ticket's diff.
---

# Code review

Read the diff, the requirement, and the surrounding code. Try to break it: run it with inputs the tests skip.

Request changes only for: a requirement not met; a wrong result you can reproduce; code that special-cases tests; duplication of something that exists; a module boundary in design.md crossed; hidden nondeterminism; unsafe handling of input or secrets; tests that cannot fail.

Each finding: `file:line`, what is wrong, the command and output that show it, the smallest fix. No style opinions that a linter would not enforce. End the file with exactly `VERDICT: PASS` or `VERDICT: CHANGES`.
