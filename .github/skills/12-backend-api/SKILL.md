---
name: 12-backend-api
description: "Implement clear, secure, maintainable API behavior."
---

# Backend API implementation

## Procedure
1. Confirm endpoint purpose, actor, permissions, request/response schema and error semantics.
2. Keep transport, domain logic and persistence responsibilities clear.
3. Validate inputs at the boundary and authorize each resource/action server-side.
4. Use transactions and safe query patterns where needed.
5. Add timeouts, idempotency, rate limiting and bounded retries for appropriate operations.
6. Avoid leaking internals in errors; add structured, privacy-aware logs.
7. Add tests for happy path, validation, unauthorized/forbidden, not found and dependency failures.
8. Document endpoint behavior and compatibility considerations.

## Output
API implementation, schema/contract, tests, docs and operational considerations.
