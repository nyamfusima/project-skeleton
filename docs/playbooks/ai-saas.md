# AI SaaS

- **Typical architecture:** browser/client, authenticated application API, tenant-aware data store, provider adapter, async jobs only where latency/work requires, usage/billing ledger, observability. Keep provider details behind a narrow boundary.
- **Skills:** discovery, requirements, architecture, auth, API security, database, AI feature architecture, structured outputs, evaluation, AI security, deployment.
- **Agents:** Product Manager, Architect, UX/UI, Backend, AI Engineer, Database Architect, API Security Reviewer, QA, AI Evaluator, DevOps.
- **Security:** tenant ownership at every query/tool; least-privilege provider keys; data retention/region review; quotas, abuse controls, privacy deletion, audit and secrets management.
- **Testing:** domain tests, tenant isolation, provider contract fixtures, failure/timeout paths, AI regression set, browser journeys, load/cost tests.
- **Infrastructure:** choose managed/container runtime from workload and team; separate web and workers only when needed; backups, secrets, alerts, migrations and rollback.
- **Failure points:** unbounded inference spend, cross-tenant leakage, no graceful provider outage path, undocumented data retention, billing/usage drift.
