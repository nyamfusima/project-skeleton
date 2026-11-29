---
name: 07-testing-strategy
description: "Build a practical test pyramid around user-visible risk."
---

# Testing strategy

## Procedure
1. Map critical requirements to unit, integration, contract, component, end-to-end or manual tests.
2. Test domain rules and edge cases independently of frameworks where possible.
3. Test API validation, authorization, status/error behavior and persistence boundaries.
4. Test UI loading, empty, error, success, keyboard and responsive behavior.
5. Mock external services at boundaries; maintain a small number of realistic integration tests.
6. Use stable fixtures and deterministic tests; avoid real credentials and production data.
7. Run focused tests during development and the full required suite before release.
8. Report skipped tests and environment-dependent gaps explicitly.

## Output
Test matrix, commands, fixtures, coverage of critical paths and known gaps.
