---
name: implement
description: Make the locked tests pass with the smallest clean change.
---

# Implement

1. Read the tests, the design's interfaces, and the neighbouring code. Search for reusable code.
2. Change only the ticket's `files`. The smallest change that satisfies the requirement, not just the test inputs: no special-casing test values.
3. Run `test_cmd`, then every command in `aak.gates.toml`. Read all output.
4. Read your own diff. Remove debug output, duplication and anything unused.
