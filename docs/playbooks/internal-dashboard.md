# Internal dashboard

- **Typical architecture:** authenticated internal client, API with role/record-level authorization, read-optimized queries, audit for sensitive changes; avoid exposing direct database access to browser.
- **Skills:** UX research, design systems, auth, API security, database, API design, accessibility, testing, documentation.
- **Agents:** Product Manager, UX/UI, Frontend, Backend, Database Architect, API Security Reviewer, QA, Documentation.
- **Security:** internal does not mean trusted; SSO/MFA where appropriate, least privilege, record-level access, audit exports, session controls and data minimization.
- **Testing:** role matrix, forbidden record access, high-volume table behavior, keyboard use, exports, filters, empty/error states and browser flows.
- **Infrastructure:** approved identity provider/network, protected environments, logs with redaction, backup and access review ownership.
- **Failure points:** overbroad staff roles, sensitive data exports, stale metrics presented as current, inaccessible dense tables.
