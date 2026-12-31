---
name: reverse-engineer
description: Learn how existing software behaves, only where permitted, keeping evidence.
---

# Reverse engineering

**Permission first.** Proceed only if `docs/intake.md` "References and permissions" says the human owns the target or is allowed to analyse it. Never bypass licence checks, DRM or authentication, and never copy code, art or text into this project. You extract behaviour and formats, then implement them independently.

Pick from `docs/tools.md`:
| target | tool |
|---|---|
| JavaScript / Electron app | `npx -y rea-agents@latest analyze-javascript-application PATH --json` (pin the version you first use) |
| Android APK / JAR | `jadx -d OUT file.apk` |
| native binary | REA MCP tools if registered; else Ghidra `analyzeHeadless`, IDA batch mode, Hopper or rizin |
| web app | network log and public source maps |

Put raw output outside the repository. In `docs/evidence/NAME.md` record: target, version, SHA-256, tool and version, command, the observed behaviour, and confidence. Then confirm the behaviour by running the original where possible, and turn it into a test case. Unconfirmed decompiler output is a hypothesis.
