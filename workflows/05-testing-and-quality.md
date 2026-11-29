# 05 — Testing and quality

Run checks at increasing scope:
1. Formatter/linter/type checks for changed files.
2. Focused unit/component tests.
3. Integration/contract tests around boundaries.
4. End-to-end tests for critical user journeys.
5. Production build and startup smoke test.
6. Bug Hunter adversarial pass.
7. Security review and frontend accessibility/responsive review.
8. QA release gate.

When a check cannot run, report why and what remains unverified. Do not replace a failing test with a claim that the code "looks correct".
