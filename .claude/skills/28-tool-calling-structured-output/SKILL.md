---
name: 28-tool-calling-structured-output
description: Constrain model tool use and validate structured outputs as untrusted proposals.
---

# Tool calling and structured outputs

## Use when
Models need to call application functions or return machine-readable results.

## Inputs
Task schema, provider API/version, tool capabilities, user authorization, side-effect risk, and failure policy.

## Workflow
1. Define a small schema with strict types, bounds, enums, and explicit optionality.
2. Expose only task-specific tools; validate each argument server-side and derive identity/tenant from trusted context.
3. Separate proposed action from execution; re-check permission and state at execution time.
4. Validate parsed output, handle refusals/truncation/malformed content, and reject unknown fields when appropriate.
5. Add idempotency and user confirmation for consequential actions.
6. Bound calls, tokens, payloads, timeout, retries, and tool result size; redact sensitive output.
7. Test malformed arguments, tool denial, stale state, duplicate call, refusal, and prompt injection.

## Deliverables and checks
Schema/tool registry, validation and execution boundary, observable errors, and tests. Check that schema validity is not mistaken for factual correctness or authorization.

## Common mistakes
Executing model-supplied identifiers without ownership checks; oversized tools; permissive coercion; exposing internal exception details.
