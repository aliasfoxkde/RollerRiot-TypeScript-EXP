---
name: pr-workflow
description: Drive pull requests to merge with proof: merge gate, babysitting, modernization dispositions, and safe rebasing.
---

# PR workflow

Adapted from TStack's PR workflow insights for fully autonomous operation. No human in the loop: every decision is a deterministic check.

## Merge gate

A PR merges only when ALL of these hold (checked by `aak.github.merge_gate`):
1. Every required check is green — no failures, no pending.
2. No reviewer has requested changes.
3. The branch is mergeable with base (no conflicts).
4. The PR is not a draft.

Never merge on "looks good" or agent confidence. The gate is the proof.

## Babysitting

- Run `aak github babysit <N>` as a background job, never as a polling loop inside your turn.
- Exit codes: 0 = ready to merge, 1 = needs action (failed check or changes requested), 2 = bad input.
- Act only on checks and comments newer than your latest push. Old findings about old code are stale.
- Verify every bot finding against the actual code before acting. A bot is a lead, not a verdict.

## PR bodies

Lead with the problem, not an inventory of changes. A reviewer should understand WHY within two sentences. The file list is reference material, not the headline.

## Modernization dispositions

When modernizing legacy code, classify each unit first:
- **MODERNIZE**: intent is sound, implementation is dated — rewrite in place.
- **REWORK**: intent is sound but the design is wrong — redesign before rewriting.
- **ABANDON**: intent is obsolete — delete with a note in the changelog.

Check intent and drift before touching code. A modernization that changes behavior without a ticket is a regression.

## Safe rebasing

- Rebase with `--force-with-lease` against the pre-rebase head SHA only. Never against a moving branch name.
- After rebasing, run `git range-diff <old-base>..<old-head> <new-base>..<new-head>` to prove the rebase preserved your changes.
- If range-diff shows unexpected changes, stop and investigate. Do not merge a rebase you cannot account for.