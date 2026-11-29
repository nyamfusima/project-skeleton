# API and application security baseline

- Define trust boundaries and sensitive data before implementing endpoints.
- Authenticate callers and separately authorize each action/resource on the server. Check ownership and tenant boundaries on every relevant request.
- Validate and normalize all untrusted inputs; enforce payload, pagination, upload and request-size limits.
- Use parameterized queries or safe ORM APIs. Never build SQL, shell commands, paths or executable code by concatenating user input.
- Keep secrets out of source control, client bundles, logs, error messages and prompts. Use secret managers/environment injection.
- Configure CORS narrowly; use secure cookie/session settings, CSRF protection where applicable, security headers and TLS.
- Rate-limit and monitor sensitive endpoints; consider brute force, enumeration, scraping and cost abuse.
- Verify webhook signatures and replay protections. Validate uploaded files by content and size, not just filename/MIME header.
- Set timeouts, bounded retries, circuit breaking/fallbacks where needed; make retried writes idempotent.
- Avoid leaking stack traces, database details, tokens or personal data in responses/logs.
- Apply least privilege to database roles, cloud identities, service accounts and integration credentials.
- Protect migrations, backups, retention, deletion, audit logs and tenant isolation where relevant.
- Review dependencies, container base images, CI permissions and infrastructure exposure.
- Threat-model the actual product. This baseline is not a substitute for a security assessment or legal/compliance review.
