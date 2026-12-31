---
name: tdd
description: Write failing tests for one ticket, before the code exists.
---

# Tests first

- Change only the ticket's `tests` files. Write no implementation.
- Take expected values from the requirement's `Accept:` line, never from running code.
- Use the public interface in `docs/design.md`. Do not test private helpers or call order.
- Cover the normal case, each boundary, and each error case named by the requirements.
- Every test asserts something that a plausible wrong implementation would fail. No `assert True`, no skips.
- No sleeping, real network or real clock.
- Run the ticket's `test_cmd` and confirm it fails because the behaviour is absent.
