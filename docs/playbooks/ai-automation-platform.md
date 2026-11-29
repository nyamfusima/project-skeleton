# AI automation platform

- **Typical architecture:** workflow definition/versioning, scheduler/queue, isolated worker execution, connector adapters, credential vault, run/event store, approval UI, audit trail.
- **Skills:** requirements, architecture, agentic systems, third-party integrations, background jobs, auth, AI security, testing, observability.
- **Agents:** Product Manager, Architect, Backend, AI Engineer, API Security Reviewer, QA, Bug Hunter, Performance, DevOps.
- **Security:** isolate tenants and executions; scope credentials per connector; validate trigger signatures; approval gates for high-impact actions; prevent SSRF/code execution and secret leakage.
- **Testing:** deterministic workflow simulation, duplicate/retry behavior, connector contract tests, authorization, cancellation, replay, load and abuse cases.
- **Infrastructure:** durable queue/state store, bounded workers, dead-letter handling, encrypted secrets, retention, per-tenant quotas and operational dashboards.
- **Failure points:** duplicate side effects, unbounded retries, unsafe connector permissions, difficult replay/debugging, credential exposure in logs.
