---
name: sandbox
description: Run untrusted or exploratory commands inside a bwrap sandbox.
---

# Sandboxed execution

1. Check availability: `python3 -c "from aak.sandbox import sandbox_available; print(sandbox_available())"`. If false, commands run unsandboxed — say so in the ticket notes.
2. Wrap risky commands: `python3 -c "from aak.sandbox import run_sandboxed; print(run_sandboxed(['cmd', 'args'], pathlib.Path('.')))"`.
3. Policy: root filesystem read-only, project directory writable, /tmp writable, network isolated by default.
4. Network needed (e.g. package install): pass `network=True` — record in the ticket why.
5. Never sandbox a command that writes outside the project directory; it will fail by design.
6. Sandbox is isolation, not permission: a sandboxed command still must not destroy data.