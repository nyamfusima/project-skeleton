---
name: 34-refactoring-technical-debt
description: Reduce a verified maintenance risk while preserving observable behavior and keeping scope bounded.
---

# Refactoring and technical debt

## Use when
Code duplication, complexity, coupling, fragility, or an explicit debt item slows changes or creates measurable risk.

## Inputs
Concrete pain point, affected behavior, existing tests/telemetry, compatibility constraints, and desired outcome.

## Workflow
1. Inspect callers, tests, history/docs, and runtime behavior; state the cost/risk of leaving the debt.
2. Confirm a behavior-preserving refactor is needed; define in/out-of-scope modules.
3. Capture current behavior with tests or characterization cases before restructuring.
4. Make small mechanical steps; preserve interfaces and data semantics; avoid mixing unrelated feature work.
5. Run focused and broader checks available; compare public contracts and performance where relevant.
6. Remove obsolete code only after references and migrations are understood; record any remaining debt and owner.

## Deliverables and checks
Evidence of the debt, focused change, behavior-preservation tests, and residual risk. Review diff size and ensure no accidental API/schema/security changes.

## Common mistakes
Refactoring by aesthetic preference; broad rewrite without baseline; opportunistic unrelated cleanup; retaining abstraction with no real reuse.
