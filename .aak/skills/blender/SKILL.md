---
name: blender
description: Headless 3D modeling and rendering with Blender (bpy scripting).
---

# Blender

Blender is used for mesh modeling, animation, and rendering. Headless mode (`blender --background --python script.py`) enables deterministic scripting.

## Availability

1. Check: `blender --version`. If absent, Blender is out of scope for this project — record it in `docs/intake.md` under "Assumptions".
2. Complements the model3d skill: sculta = B-rep CAD (engineering, parametric), Blender = mesh/animation (art, rendering).

## Headless scripting

```bash
blender --background --python script.py
```

The script runs in Blender's Python environment (`bpy` module). No GUI; all operations are deterministic.

## Example script

```python
import bpy

# Clear default scene
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete()

# Create a cube
bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 0))

# Set up camera and light
bpy.ops.object.camera_add(location=(7, -7, 5))
bpy.context.scene.camera = bpy.context.active_object

bpy.ops.object.light_add(type="SUN", location=(5, 5, 10))

# Render
bpy.context.scene.render.filepath = "//render.png"
bpy.ops.render.render(write_still=True)
```

## Deterministic gates

1. **Export success**: glTF/FBX/PNG export completes without error. `bpy.ops.export_scene.gltf(filepath='model.glb')` returns.
2. **Render success**: `bpy.ops.render.render(write_still=True)` writes a file. The file exists and is > 0 bytes.
3. **Mesh validation**: No non-manifold edges, no boundary edges. Check with `bpy.ops.mesh.validate()`.

## Evidence

- Save renders under `docs/evidence/` with descriptive names.
- Save exported models under `docs/evidence/` or the project's output directory.
- Every render produces a PNG; the file's existence is the proof.

## Anti-patterns

- Do not use the GUI; use headless mode for determinism.
- Do not skip mesh validation; non-manifold geometry breaks exports.
- Do not claim a render succeeded without checking the file exists.
- Do not mix sculta (B-rep) and Blender (mesh) workflows in one ticket; split them.