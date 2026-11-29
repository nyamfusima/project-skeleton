---
name: 19-frontend-performance-browser
description: Measure frontend performance and verify real browser behavior before optimizing.
---

# Frontend performance and browser testing

## Use when
User-visible slowness, large bundles, layout instability, cross-browser issues, or a critical journey needs browser-level verification.

## Inputs
Target route and journey, supported devices/browsers, performance budget if any, build scripts, and reproducible baseline.

## Workflow
1. Reproduce in a production-like build; record device/network/browser and baseline.
2. Identify whether delay is network, rendering, scripting, images/fonts, or backend; inspect traces and bundle reports.
3. Set measurable budgets tied to the experience; prioritize the largest measured bottleneck.
4. Make one focused change and compare the same route under comparable conditions.
5. Use browser automation (for example Playwright) for critical navigation, form, error, responsive, and accessibility smoke paths.
6. Keep assertions resilient and use deterministic fixtures; do not depend on live third parties in ordinary tests.

## Deliverables and checks
Baseline, evidence, prioritized fix, before/after measurement, and browser scenarios. Check no regression in functionality, keyboard access, errors, and supported browsers.

## Common mistakes
Optimizing development mode; relying on synthetic metrics alone; flaky timing sleeps; adding a tool before checking existing scripts.
