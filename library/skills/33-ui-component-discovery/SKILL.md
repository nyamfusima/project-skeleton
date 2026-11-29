---
name: 33-ui-component-discovery
description: Find, evaluate, and adapt reusable UI components without compromising fit, accessibility, or maintainability.
---

# UI component discovery

## Use when
A screen needs a non-trivial component and existing project components do not meet the need. Relevant sources may include shadcn/ui, 21st.dev, Magic UI, Radix, Lucide, or the project's established library.

## Inputs
User task and visual direction, framework/version, current design tokens, accessibility needs, dependency policy, license policy, target devices, and existing component inventory.

## Workflow
1. Inspect existing components and package versions; prefer a matching component already in the repo.
2. Describe the required behavior, variants, keyboard model, responsive states, and design fit before searching.
3. Search official/library sources; distinguish maintained primitives from copied snippets and generated examples.
4. For candidates (including shadcn/ui, 21st.dev, Magic UI, and Lucide), inspect source/license or terms, dependencies, framework compatibility, accessibility semantics, responsiveness, bundle/runtime cost, and maintenance.
5. Reject components with hidden network calls, unsafe dynamic code, excessive dependencies, inaccessible controls, or incompatible license/policy.
6. Adapt the chosen component to local tokens and semantic markup; keep copied code focused and document its source/license when required.
7. Test keyboard/focus, touch, narrow/medium/wide layouts, empty/error/loading states, and reduced motion if animated.

## Deliverables and quality checks
Candidate comparison (or reason to build locally), selected implementation, source/license note where applicable, dependency impact, and verification evidence. Check visual consistency, contrast, labels, focus, no dead controls, and no placeholder content.

## Common mistakes
Copying a gallery demo without checking license/dependencies; mixing component systems; adopting Magic UI animation for decoration; treating an icon's visual appearance as an accessible name; installing an entire library for one small primitive.
