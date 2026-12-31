---
name: godot
description: Headless Godot game testing and scene validation.
---

# Godot

Godot 4.x is used for 2D/3D game development. Headless mode (`godot --headless`) enables deterministic testing without a GUI.

## Availability

1. Check: `godot --version`. If absent, Godot is out of scope for this project — record it in `docs/intake.md` under "Assumptions".
2. Pairs with the vision skill: screenshot capture + OCR for visual validation.

## Headless testing

```bash
godot --headless --script test.gd
```

The script runs in Godot's GDScript environment. No GUI; all operations are deterministic.

## Example test script

```gdscript
extends SceneTree

func _init():
    # Load a scene
    var scene = load("res://scenes/main.tscn")
    var instance = scene.instantiate()
    root.add_child(instance)
    
    # Validate the scene
    assert instance != null, "Scene failed to load"
    assert instance.has_node("Player"), "Player node missing"
    
    # Capture a screenshot (requires viewport)
    var viewport = instance.get_viewport()
    var image = viewport.get_texture().get_image()
    image.save_png("res://docs/evidence/screenshot.png")
    
    print("Test passed")
    quit()
```

## Deterministic gates

1. **Scene loads**: `load("res://scenes/main.tscn")` returns a valid PackedScene. `instantiate()` returns a Node.
2. **Nodes present**: Critical nodes exist. `instance.has_node("Player")` returns true.
3. **Screenshot exists**: `image.save_png(path)` writes a file. The file exists and is > 0 bytes.
4. **No errors**: Godot's error output is empty. Check stderr for "ERROR" or "SCRIPT ERROR".

## Evidence

- Save screenshots under `docs/evidence/` with descriptive names.
- Save test output under `docs/evidence/` when debugging.
- Every test run produces a screenshot; the file's existence is the proof.

## Anti-patterns

- Do not use the GUI; use headless mode for determinism.
- Do not skip scene validation; missing nodes break the game.
- Do not claim a test passed without checking the screenshot exists.
- Do not test animations or transitions; they are non-deterministic.