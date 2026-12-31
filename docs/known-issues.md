# Known Issues

## Verified Issues

None. All automated tests pass.

## Unverified (requires human playtest)

1. **Fun and feel**: The game mechanics (push, evade, pass, hold zone) are
   implemented and tested, but whether they are fun requires human playtesting.

2. **Sound quality**: Procedural audio is generated and plays without errors, but
   whether the sounds are pleasant or annoying requires human listening.

3. **Visual polish**: The game uses primitive figures and procedural animation.
   Whether this looks good or needs art assets requires human judgment.

4. **Gamepad support**: Input actions are defined, but gamepad support has not
   been tested with real hardware.

5. **Performance**: The game runs at 60 FPS in headless tests, but actual
   performance on target hardware (especially web) has not been measured.

## Defects Found During Development

None. All tests pass.

## Notes

- The game uses primitive figures (BoxMesh, SphereMesh, CapsuleMesh) instead of
  rigged character models. This is intentional and documented in
  `assets/LICENSES.md`.
- Audio is procedurally generated rather than loaded from files. This keeps the
  build size small but may sound synthetic.
- The web build is deployed to GitHub Pages and verified to load without console
  errors.