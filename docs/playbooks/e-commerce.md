# E-commerce application

- **Typical architecture:** storefront/catalog, inventory and pricing domain, checkout/order service, payment provider, fulfillment integration, admin and event/audit records.
- **Skills:** API design, third-party integrations, auth, database, API security, frontend, background jobs, testing, incident response.
- **Agents:** Product Manager, Architect, UX/UI, Frontend, Backend, Database Architect, API Security Reviewer, QA, Bug Hunter, DevOps.
- **Security:** never handle/store raw card data unless explicitly in a compliant design; verify provider webhooks; authorize admin operations; protect PII and exports.
- **Testing:** price/inventory concurrency, idempotent checkout, payment failure/refund, duplicate webhooks, tax/shipping boundaries, accessibility and browser checkout.
- **Infrastructure:** provider sandbox, order reconciliation, backups, fraud/abuse monitoring, incident and refund runbooks.
- **Failure points:** trusting client price, double charging, inventory races, webhook spoofing/replay, untested refund paths.
