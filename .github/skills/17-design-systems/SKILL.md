---
name: 17-design-systems
description: Establish reusable visual tokens and component boundaries suited to a product.
---

# Design systems and component architecture

## Use when
Creating multiple related screens, standardizing an inconsistent interface, or selecting a component library.

## Inputs
Audience, primary tasks, brand/reference material, platform, existing components/tokens, accessibility needs, and team capacity.

## Workflow
1. Inspect the current UI, dependencies, styles, and user journey before proposing a system.
2. Set visual direction and hierarchy; define color, type, spacing, sizing, elevation, motion, and focus tokens only as needed.
3. Group components by stable behavior and semantics, not by one-off appearance.
4. Prefer native elements and existing library primitives; evaluate shadcn/ui, Radix, 21st.dev, Magic UI, and Lucide for fit, license, accessibility, dependencies, and maintenance.
5. Specify variants, responsive behavior, interaction states, keyboard behavior, and content constraints.
6. Implement a representative flow, then extract a component only after repeated use is clear.
7. Document usage and exceptions; remove dead or conflicting styles.

## Deliverables and checks
Concise design direction, tokens, component inventory, implementation, and usage examples. Check contrast, focus visibility, reduced motion, responsive behavior, bundle/dependency impact, and consistency.

## Common mistakes
Building a component framework before screens; too many tokens; changing library defaults without documenting it; using decorative variants that obscure hierarchy.
