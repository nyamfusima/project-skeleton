# 06 — Bug hunt, security and QA

Run these as separate passes; they answer different questions.

1. **Bug Hunter:** Can the feature be broken? Explore boundaries and failure paths. Require reproducible evidence.
2. **API Security Reviewer:** Can an attacker or unauthorized user cross a trust boundary? Review data access and abuse cases.
3. **QA Engineer:** Does the implementation meet acceptance criteria and behave consistently? Run tests and check regression risk.
4. **Release gate:** Resolve blockers, document accepted risks and run final checks.

Do not treat an AI review as a security certification. High-risk systems may need specialist human review and formal testing.
