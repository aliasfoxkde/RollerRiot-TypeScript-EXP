---
name: browser-test
description: End-to-end browser validation with Playwright (deterministic gates).
---

# Browser testing

Playwright drives a real browser for E2E validation. Every check is deterministic: HTTP status, console errors, selector presence, screenshot existence.

## Availability

1. Check: `npx playwright --version`. If absent, install: `npm init -y && npm install -D @playwright/test && npx playwright install`.
2. If Playwright is unavailable, browser testing is out of scope for this project — record it in `docs/intake.md` under "Assumptions".

## Deterministic gates

Every browser test must pass these checks:

1. **HTTP 200**: The page loads without error. `page.goto(url)` returns a response with `status() === 200`.
2. **No console errors**: `page.on('console', ...)` captures no `error`-level messages. Warnings are allowed.
3. **Key elements present**: Selectors for critical UI elements exist. `page.locator(selector).isVisible()` returns true.
4. **Screenshot exists**: `page.screenshot({ path: 'docs/evidence/screenshot.png' })` writes a file. The file exists and is > 0 bytes.

## Test structure

```typescript
import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  const response = await page.goto('http://localhost:3000');
  expect(response?.status()).toBe(200);
  
  const errors: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  
  await page.locator('h1').isVisible();
  await page.screenshot({ path: 'docs/evidence/homepage.png' });
  
  expect(errors).toHaveLength(0);
});
```

## Evidence

- Save screenshots under `docs/evidence/` with descriptive names.
- Save console logs under `docs/evidence/` when debugging.
- Every test run produces a screenshot; the file's existence is the proof.

## Anti-patterns

- Do not test visual appearance (pixel-perfect); test structure (selectors, text).
- Do not test animations or transitions; they are non-deterministic.
- Do not skip console error checks; they catch real bugs.
- Do not claim a test passed without running it and saving evidence.