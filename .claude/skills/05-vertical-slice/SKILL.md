---
name: 05-vertical-slice
description: "Deliver one complete user outcome before expanding scope."
---

# Build a thin vertical slice

## Procedure
1. Choose the highest-value happy path that validates architecture.
2. Confirm UI interaction, API contract, domain logic and persistence/integration behavior.
3. Implement the smallest working path end-to-end.
4. Add input validation, authorization and meaningful failure handling from the start.
5. Add tests for the main path and one or two important failure paths.
6. Run locally and manually verify the real user journey.
7. Review the diff, document the behavior and only then expand to the next slice.

## Avoid
Building many disconnected screens, mock-only APIs presented as complete, premature abstraction, and parallel implementation against changing contracts.
