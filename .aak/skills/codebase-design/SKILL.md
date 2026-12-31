---
name: codebase-design
description: Design deep modules with clear seams before any code exists.
---

# Codebase design

`docs/design.md` needs these `## ` sections:
- **Modules**: folder tree; each module's one responsibility and which modules it may import. Dependencies point toward the pure core.
- **Interfaces**: the public signatures and types of each module. Small surface, much behind it.
- **Data**: schemas, ownership, persistence.
- **Errors**: what can fail and who handles it.
- **Determinism**: how clock, randomness, network and files are injected.
- **Reuse**: shared helpers and which existing libraries replace custom code.
- **Testing**: the seams tests use. Test public behaviour; fake only at process boundaries.

For each major choice, sketch a second design and say why it lost (`docs/adr/`). The core must run without a UI, network or real clock.
