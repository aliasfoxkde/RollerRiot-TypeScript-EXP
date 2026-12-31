---
name: stack-selection
description: Pick the right stack for the project from a deterministic decision table.
---

# Stack selection

The stack is decided by keyword matching on the ticket, never by model opinion. The table below is the single source of truth; `aak/gates.py` `STACK_TABLE` is the code that enforces it.

## Decision table

| Stack | Keywords | Guidance |
|-------|----------|----------|
| **python** | python, ml, machine learning, ai, data science, prototype, prototyping, scripting, automation, notebook, pandas, numpy | Python 3.12+. Fast iteration: venv, pytest, ruff. Prefer the standard library; pin dependencies. |
| **rust** | rust, performance-critical, optimized binary, systems, wasm, webassembly, cli binary, low-level, memory safety | Rust stable. `cargo build --release`. Note: Blood/Blood-Anything is early pre-alpha — experimental only, do not build production tooling on it. |
| **vite-react** | vite, react, spa, client-side, csr, frontend app, single page, static site | Vite + React + TypeScript. CSR. Deploy static builds to Cloudflare Pages, GitHub Pages, or Vercel. |
| **nextjs** | next.js, nextjs, ssr, server-side rendering, ssg, static site generation | Next.js (App Router) or Vite with SSR. Deploy to Vercel or VPS. |
| **fastapi** | fastapi, api, rest, backend, web service, endpoint | FastAPI (Python) for iteration, or Axum (Rust) for performance. OpenAPI docs automatic. |
| **godot** | godot, game, gdscript, 2d game, 3d game, game engine | Godot 4.x with GDScript. Headless testing: `godot --headless`. |
| **blender** | blender, bpy, 3d art, animation, rendering, mesh, 3d modeling, rigging | Blender (bpy) for mesh, animation, rendering. Headless: `blender --background --python script.py`. |
| **sculta** | sculta, cad, b-rep, engineering, parametric, watertight | sculta for B-rep CAD. See model3d skill. Watertight checks mandatory. |
| **tauri** | tauri, desktop app, gui, electron, cross-platform desktop | Tauri (Rust, small) or Electron (complex). Tauri preferred for performance. |

## How to use

1. The driver detects the stack from the ticket's goal, requirements, and files using word-boundary keyword matching.
2. The detected stack and its guidance are injected into every prompt as `# STACK GUIDANCE (<stack>)`.
3. Follow the guidance. Do not switch stacks mid-project without recording the decision in `docs/adr/`.
4. If no stack is detected, the project is stack-agnostic; use the persona's defaults.

## Deployment targets

- **Static (CSR)**: Cloudflare Pages, GitHub Pages, Vercel.
- **SSR**: Vercel, VPS (Node.js or Bun runtime).
- **API/backend**: VPS, Docker, or serverless (FastAPI/Axum).
- **Desktop**: Tauri (small), Electron (complex).
- **Game**: Godot export presets (Windows, Linux, macOS, Web).

## Anti-patterns

- Do not use Python for performance-critical binaries; use Rust.
- Do not use Vite+React for SSR; use Next.js or Vite with SSR.
- Do not use Electron for simple desktop apps; use Tauri.
- Do not build production tooling on Blood/Blood-Anything (pre-alpha, experimental).
- Do not use sculta for mesh/animation; use Blender.