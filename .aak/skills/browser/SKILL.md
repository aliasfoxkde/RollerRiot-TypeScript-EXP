---
name: browser
description: Extract web content with the lightweight headless browser (lightpanda).
---

# Browser extraction

1. Check availability first: `python3 -c "from aak.browser import browser_available; print(browser_available())"`. If false, say so and stop — never claim a fetch you did not run.
2. One-off extraction: `lightpanda fetch --dump markdown <url>` for readable content, `--dump html` for markup, `--dump png` for a layout render.
3. Wait for content on JS-heavy pages: add `--wait-until networkidle` or `--wait-selector <css>`. Default wait is 5s.
4. Keep output bounded: `--dump-max-bytes 200000` prevents flooding context.
5. Strip noise when you only need the article: `--strip-mode clutter`.
6. Save evidence under `docs/evidence/` with the URL and fetch date in a sidecar note.
7. Multiple URLs in one call: pass them all with `--json` for structured results.