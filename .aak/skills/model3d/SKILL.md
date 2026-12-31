---
name: model3d
description: Create and inspect 3D models with the sculta B-rep engine.
---

# 3D modeling

1. Check availability: `python3 -c "from aak.model3d import model3d_available; print(model3d_available())"`. If false, 3D work is out of scope for this project — record it.
2. Model with sculta scripts: primitives (`box`, `cyl`, `sphere`, `cone`, `torus`), 2D profiles (`rect2d`, `circle2d`, `poly2d`), operations (`extrude2d`, `revolve`, `sweep`, `loft`, `union`, `cut`).
3. Every sculta result is checked: watertight (WT), non-manifold edges (NM), boundary edges (B), genus (g). A failed step is undone automatically with an error — read the error, fix the script, retry.
4. Keyword hints: sculta suggests correct keywords on typos (`did you mean 'sz'?`). Use them.
5. Export: `--out model.glb` for glTF, `--render preview.png` for a visual check, `--strict` to enforce watertight manifold.
6. Inspect existing models: `sculta inspect model.glb`. Lint scripts before running: `sculta lint`.
7. Units: sculta works in millimeters by default. State the unit in the ticket.