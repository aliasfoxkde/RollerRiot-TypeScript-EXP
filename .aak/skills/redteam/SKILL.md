---
name: redteam
description: Attack the kit's own deterministic gates to find evasions, then close each evasion with a verified defense. USE WHEN: hardening aak/gates.py or proving a gate cannot be fooled. NOT FOR: loosening a gate to pass an attack, or editing gates without the ledger.
---

# Red team the gates

The gates are deterministic, so they can be attacked deterministically. This
skill runs the opposing system: find every evasion, turn each into a defense,
keep the kit green.

1. **Attack in a throwaway target.** Never mutate the real repo. `redteam/harness.py`
   builds a minimal valid project in a temp dir; each strategy mutates it and runs
   one gate. Read the result, do not assume it.
2. **Classify honestly.** A strategy that evades a gate it was never meant to
   catch is a by-design evasion, not a gap. Only `"caught"` strategies that evade
   are open gaps. Never reclassify a gap as by-design to make the numbers look
   better.
3. **Close gaps with exact-text defenses.** `redteam/defend.py` patches
   `aak/gates.py` by unique anchor text. A defense is kept only if it closes a
   gap, the baseline stays green, and nothing regresses. Fix the gate; never
   loosen it to let an attack through.
4. **Hill-climb, one round at a time.** `python3 -m redteam.run --iterate N`
   composes defenses, runs every strategy, applies what closes a gap, and records
   the round. Stop when no defense closes a remaining gap. Report the ledger, not
   a feeling.
5. **Prove the kit still works.** After any `--apply`, run `python3 selftest.py
   --parallel 8` (expect 19/19) and `python3 dogfood.py` (expect PASSED). A
   defense that breaks either is reverted.

## Invariants

- The real repository is never mutated by an attack.
- Probe mode restores `aak/gates.py` on exit; only `--apply` keeps defenses.
- Every defense is verified against the baseline before it is kept.
- Known limitations (`split-token-todo`, `constant-impl`) are reported open,
  never hidden.
