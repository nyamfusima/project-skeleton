---
name: 18-responsive-accessibility
description: Design responsive layouts and accessible interactions across input methods and viewport sizes.
---

# Responsive design and accessibility

## Use when
Building or reviewing any user-facing interface, especially forms, navigation, dense data, or touch interactions.

## Inputs
Supported browsers/devices, content and tasks, design system, target breakpoints (if established), accessibility target, and existing UI.

## Workflow
1. Inspect the actual page and content; determine semantic structure and keyboard path.
2. Use content-driven breakpoints and reflow; decide what changes on narrow screens rather than merely shrinking.
3. Use landmarks, headings, labels, native controls, descriptive errors, visible focus, and sensible reading order.
4. Support keyboard and touch; avoid hover-only actions and inaccessible custom widgets.
5. Check zoom/reflow, contrast, motion preferences, target size, and screen-reader names/state.
6. Verify key screens at representative narrow, medium, and wide widths with browser tools; record viewport and findings.

## Deliverables and checks
Responsive implementation or prioritized findings with reproduction steps. Check keyboard-only completion, focus order, labels/errors, contrast, zoom, layout overflow, and reduced motion. Automated scans supplement manual review.

## Common mistakes
Using color alone; hiding essential actions on mobile; inaccessible placeholder-only labels; treating one automated score as conformance.
