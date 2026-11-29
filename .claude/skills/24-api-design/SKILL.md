---
name: 24-api-design
description: Define stable, documented API contracts aligned with product behavior and client needs.
---

# API design

## Use when
Creating or changing an API consumed by another service, browser, mobile client, or partner.

## Inputs
Use cases, consumers, auth model, domain constraints, existing conventions, versioning policy, and error expectations.

## Workflow
1. Inspect current routes, schemas, and consumers; preserve compatible behavior unless a migration is planned.
2. Model resources/actions and choose HTTP semantics, naming, pagination, filtering, and idempotency deliberately.
3. Specify request/response/error schemas, status codes, auth scopes, and examples before implementation.
4. Validate input and output at boundaries; keep internal errors separate from public errors.
5. Define compatibility/versioning and deprecation behavior; avoid exposing persistence models as contracts.
6. Implement contract tests and update generated/open API documentation from the source of truth.

## Deliverables and checks
Endpoint/schema specification, compatibility note, implementation plan, and contract tests. Check auth and ownership on every operation, size limits, pagination stability, and error consistency.

## Common mistakes
Ambiguous partial updates; unbounded list endpoints; leaking stack traces; undocumented breaking changes; inconsistent null/missing semantics.
