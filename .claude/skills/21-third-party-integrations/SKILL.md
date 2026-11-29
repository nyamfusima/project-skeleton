---
name: 21-third-party-integrations
description: Integrate external APIs and webhooks with explicit contracts, resilience, and data boundaries.
---

# Third-party APIs and webhooks

## Use when
Connecting payment, identity, messaging, storage, analytics, or any external service.

## Inputs
Official provider docs/version, credentials mechanism, data exchanged, expected volume, timeout/SLA, retry semantics, webhook events, and failure behavior.

## Workflow
1. Inspect existing clients and official documentation; pin API versions and avoid inventing payloads.
2. Define an internal adapter/interface and validated request/response schemas.
3. Keep credentials server-side; restrict scopes and redact sensitive fields in logs.
4. Set connection/read timeouts, bounded retries with jitter only for safe/idempotent operations, and circuit/fallback behavior where appropriate.
5. For webhooks, verify signatures against raw bytes, enforce timestamp/replay limits, deduplicate event IDs, and respond promptly.
6. Handle rate limits, pagination, partial failure, schema drift, and provider outages explicitly.
7. Test with fixtures/sandbox and verify idempotency, signature failures, retries, and data minimization.

## Deliverables and checks
Adapter contract, config/env documentation, error mapping, operational signals, and deterministic tests. Check secrets, timeout bounds, webhook authenticity, duplicate delivery, and privacy.

## Common mistakes
Blind retrying non-idempotent requests; trusting webhook JSON without verification; leaking raw provider errors; coupling domain code to provider models.
