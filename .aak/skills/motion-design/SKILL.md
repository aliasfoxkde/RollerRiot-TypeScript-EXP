---
name: motion-design
description: UI motion, animation, transitions, and 3D visual effects with performance and accessibility constraints.
---

# Motion Design

Use when adding animation, transitions, or visual effects to an interface.

## Principles

1. **Purpose over decoration.** Every animation communicates something: state change, spatial relationship, hierarchy, or feedback. If it does not, remove it.
2. **Duration scale.** Micro-interactions: 100-200ms. Transitions: 200-400ms. Page transitions: 300-500ms. Never exceed 800ms for UI motion.
3. **Easing.** Enter: ease-out (fast start, slow end). Exit: ease-in (slow start, fast end). Move: ease-in-out. Never linear for UI motion.
4. **Stagger.** Related elements animate with 50-100ms delay between each. Never all at once for lists.
5. **Reduced motion.** Respect `prefers-reduced-motion: reduce`. Replace animations with instant state changes or fades. Never remove the information, only the motion.

## Performance constraints

1. **GPU-compositable properties only.** Animate `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin` (causes layout thrash).
2. **60fps target.** If an animation drops frames, simplify it. Use `will-change` sparingly.
3. **Batch reads/writes.** Never interleave DOM reads and writes in animation loops.
4. **Pause off-screen.** Use IntersectionObserver or visibility API to pause animations not in view.

## 3D and shaders (games, WebGL)

1. **Budget.** Define a frame budget (16ms for 60fps). Measure before adding effects.
2. **LOD.** Reduce polygon count, texture resolution, and shader complexity at distance.
3. **Lighting.** Maximum 3 dynamic lights. Use baked lighting for static scenes.
4. **Post-processing.** Maximum 2 passes. Bloom and color grading are acceptable. Depth of field and motion blur are expensive.
5. **Mobile.** Halve all budgets. Test on lowest-target device, not highest.

## Game feel

1. **Screen shake.** On impact. Duration 100-200ms. Amplitude proportional to force. Never continuous.
2. **Hit flash.** 1-2 frames of white/bright tint on the hit object.
3. **Particle effects.** Emit on impact, not continuously. Pool particles. Cap at 100 active.
4. **Camera.** Smooth follow with damping. Never rigid. Never jittery.
5. **Audio sync.** Visual effects fire on the same frame as the audio trigger.

## Workflow

1. Define the motion intent: what does this animation communicate?
2. Choose duration and easing from the scale above.
3. Implement with GPU-compositable properties.
4. Test at 60fps. Profile if needed.
5. Test with reduced motion enabled.
6. Capture before/after screenshots or video as evidence.