# Full-stack SaaS

- **Typical architecture:** responsive web client, domain API, relational database, identity/session service, optional queue/cache; start as a modular monolith unless evidence supports distribution.
- **Skills:** discovery, requirements, design system, responsive accessibility, API design/security, auth, database, tests, deployment.
- **Agents:** Product Manager, Architect, UX/UI, Frontend, Backend, Database Architect, API Security Reviewer, QA, DevOps, Documentation.
- **Security:** server-side ownership checks, tenant isolation where relevant, session/CSRF policy, rate limits, secure uploads, backups and privacy deletion.
- **Testing:** domain and API tests, migration checks, browser critical paths, auth/tenant negatives, accessibility and deployment smoke tests.
- **Infrastructure:** managed database with recovery plan, CI, environment separation, health checks and staged migrations.
- **Failure points:** premature microservices, authorization only in UI, migration lockouts, missing operational ownership.
