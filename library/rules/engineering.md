# Core engineering rules

- Read before writing: inspect the codebase, dependency versions, conventions and current behavior.
- Design for the actual problem and constraints; do not cargo-cult a stack or architecture.
- Keep modules cohesive, boundaries explicit and functions/components reasonably small.
- Prefer clear names and direct control flow over clever abstractions.
- Validate data at boundaries; use types/schemas to make invalid states harder to represent.
- Fail safely and visibly. Return useful errors without leaking internals.
- Make side effects explicit; use idempotency for retryable operations where appropriate.
- Add tests at the level that best protects behavior; test outcomes, not implementation trivia.
- Keep dependencies lean and maintained; understand licenses and security implications.
- Document setup, decisions, environment variables, operational assumptions and known limitations.
- Never claim unrun checks passed. Never hide a known failure in a handoff.
