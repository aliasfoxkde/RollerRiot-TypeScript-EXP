---
name: design-system
description: Build and maintain design tokens, component libraries, and visual consistency.
---

# Design System

Use when establishing or extending the visual language of a project: tokens, components, themes.

## DESIGN.md format

A DESIGN.md file describes the visual identity to both humans and agents. It combines:

1. **Machine-readable tokens** (YAML front matter or code blocks): exact values.
2. **Human-readable rationale** (markdown prose): why those values exist.

### Token categories

```yaml
colors:
  primary: "#2563eb"
  secondary: "#7c3aed"
  background: "#ffffff"
  surface: "#f8fafc"
  text: "#0f172a"
  text-muted: "#64748b"
  border: "#e2e8f0"
  success: "#16a34a"
  warning: "#d97706"
  error: "#dc2626"

typography:
  font-family: "Inter, system-ui, sans-serif"
  font-mono: "JetBrains Mono, monospace"
  size-xs: 12px
  size-sm: 14px
  size-base: 16px
  size-lg: 18px
  size-xl: 24px
  size-2xl: 32px
  weight-normal: 400
  weight-medium: 500
  weight-bold: 700
  line-height-tight: 1.25
  line-height-normal: 1.5
  line-height-relaxed: 1.75

spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px

radius:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px

shadow:
  sm: "0 1px 2px rgba(0,0,0,0.05)"
  md: "0 4px 6px rgba(0,0,0,0.1)"
  lg: "0 10px 15px rgba(0,0,0,0.15)"
```

## Rules

1. **Never hardcode values.** Always reference tokens. If a value is not in the system, add it first.
2. **Semantic naming.** Tokens describe purpose, not appearance: `text-muted` not `gray-500`.
3. **Theme-ready.** Structure tokens so dark mode is a token swap, not a rewrite.
4. **Component variants.** Every component has: default, hover, focus, active, disabled, error states.
5. **Responsive tokens.** Spacing and typography may scale at breakpoints. Document the scale.

## Workflow

1. Read existing DESIGN.md. Never contradict established tokens.
2. If no DESIGN.md exists, create one from the project's current visual language.
3. When adding a new component, define its tokens first, then implement.
4. Run visual QA after changes. Verify contrast and consistency.
5. Update DESIGN.md when tokens change. Keep it in sync.