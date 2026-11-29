---
name: 09-api-security-review
description: "Review endpoints and data flows for common security failures."
---

# API and application security review

## Procedure
1. Inventory endpoints, actors, data classification, auth mechanisms and trust boundaries.
2. Check authentication, authorization, object ownership and tenant isolation per operation.
3. Check validation, mass assignment, injection, unsafe deserialization, file upload, path traversal and SSRF risks.
4. Check rate limits, brute-force/abuse controls, pagination and payload limits.
5. Check secrets, CORS, cookies, CSRF, TLS, security headers and error/log redaction.
6. Check webhooks, background jobs, exports and third-party integration permissions.
7. Check dependency/container/CI configuration and least privilege.
8. For AI routes, review prompt injection, tool abuse, retrieval poisoning, data exfiltration and generated-code/SQL execution.
9. Rank findings by likelihood and impact; provide concrete remediation and tests.

## Output
Threat summary, findings with severity/evidence/remediation, residual risks and verification plan. Do not claim penetration testing unless it was performed.
