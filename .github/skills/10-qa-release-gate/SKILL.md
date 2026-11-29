---
name: 10-qa-release-gate
description: "Decide whether the project is safe and complete enough to release."
---

# QA and release readiness

## Procedure
1. Verify acceptance criteria against actual behavior.
2. Run formatting, lint, type checks, unit/integration/E2E tests and production build as applicable.
3. Check responsive layouts, accessibility basics and all key UI states.
4. Verify auth, authorization, validation, secrets, error handling and abuse controls.
5. Check migrations, seed data, backups, logs, health checks and monitoring.
6. Deploy to staging/preview and smoke-test the highest-value user journeys.
7. Confirm environment variables, domain/TLS, redirects, CORS and external integrations.
8. Confirm rollback/forward-fix approach and release notes.
9. List passed, failed, skipped and not-run checks honestly.

## Output
Go/no-go recommendation, evidence, unresolved blockers, accepted risks and release checklist.
