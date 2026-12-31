---
name: visual-qa
description: Automated visual quality assurance: contrast, layout, accessibility, and responsive checks.
---

# Visual QA

Use after any UI change to verify it meets quality standards. Run before marking a visual ticket done.

## Checks (run all that apply)

### Contrast (WCAG AA)
- Normal text (under 18px): contrast ratio >= 4.5:1 against background.
- Large text (18px+ bold or 24px+): contrast ratio >= 3:1.
- Interactive elements (buttons, links, inputs): 3:1 against adjacent colors.
- Disabled elements: exempt, but must still be distinguishable.

### Layout
- No horizontal overflow at target breakpoints (320, 768, 1024, 1440).
- No overlapping elements at any breakpoint.
- Touch targets >= 44x44px on touch viewports.
- Consistent spacing (multiples of 4px or 8px).

### Accessibility
- All images have alt text (or are decorative with empty alt).
- All form inputs have associated labels.
- Focus order is logical (matches visual order).
- No keyboard traps (can always Tab out of a component).
- Color is not the sole means of conveying information.
- Animations respect prefers-reduced-motion.

### Responsive
- Content reflows correctly at each breakpoint.
- No content cut off or hidden.
- Navigation adapts (hamburger menu on mobile, full nav on desktop).
- Images scale without distortion.

## Tools

- **Contrast**: Use `aak visual-check --contrast` or a programmatic contrast calculator.
- **Screenshots**: Capture at each breakpoint. Compare visually or with pixel diff.
- **Accessibility tree**: Inspect with browser DevTools or axe-core.
- **Keyboard nav**: Tab through the entire page. Note any traps or missing focus.

## Evidence

For each visual ticket, record:
1. The command or tool used.
2. The output (pass/fail with specifics).
3. A screenshot showing the result.
4. PASS or FAIL verdict.

If a check cannot be automated, mark it UNVERIFIED and explain why. Never invent a result.