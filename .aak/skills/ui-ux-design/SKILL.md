---
name: ui-ux-design
description: Design and review user interfaces with accessibility, responsiveness, and interaction best practices.
---

# UI/UX Design

Use when building or reviewing any user-facing interface: web apps, games, mobile, desktop.

## Core principles

1. **Hierarchy first.** One primary action per screen. Secondary actions visually subordinate. Never two competing CTAs.
2. **Contrast and readability.** Text meets WCAG AA (4.5:1 normal, 3:1 large). Interactive elements meet 3:1 against adjacent colors. Test with a contrast checker, not by eye.
3. **Touch targets.** Minimum 44x44px on touch devices. 8px spacing between adjacent targets.
4. **Responsive layout.** Design mobile-first. Test at 320px, 768px, 1024px, 1440px widths. No horizontal scroll at any breakpoint.
5. **Keyboard navigation.** Every interactive element reachable via Tab. Focus visible (not just outline: none). Logical tab order. Escape closes modals. Enter/Space activates.
6. **Screen reader support.** Semantic HTML. Alt text on images. ARIA labels on icon-only buttons. Live regions for dynamic content.
7. **Feedback.** Every action produces visible feedback within 100ms. Loading states for async operations. Error messages near the problem, not in a distant toast.
8. **Consistency.** Same action looks the same everywhere. Same color means same meaning. Spacing follows a scale (4/8/12/16/24/32/48/64).

## Game UI specifics

1. **Safe area.** Inset critical HUD (health, timers, prompts) from edges. Decorative art may bleed.
2. **Gamepad navigable.** Every screen: one control focused on open, neighbours fixed, focus style distinct from hover, focus trapped inside modals.
3. **Screen stack.** Push for overlays, pop for back. Only top screen takes input. Screen below regains focus.
4. **Diegetic integration.** Prefer in-world UI (health bars on characters, menus as in-game objects) when it aids immersion.
5. **Readability at speed.** Game UI must be readable during motion. Avoid thin fonts, low contrast, small sizes.

## Workflow

1. Read DESIGN.md if it exists. Follow its tokens and rationale.
2. Sketch the information architecture: what screens exist, what flows connect them.
3. Implement with semantic markup and design tokens (not hardcoded values).
4. Run visual QA: contrast check, responsive check, keyboard nav check.
5. Capture screenshots as evidence. Compare against the design intent.

## Anti-patterns (never do these)

- Color as the only indicator (use icon + color, or text + color).
- Placeholder text as a label (labels must be visible).
- Auto-playing audio without a mute control.
- Layout shift on load (reserve space for images, fonts).
- More than 3 font sizes on one screen.
- Infinite scroll without a "load more" fallback.