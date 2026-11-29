---
name: 36-incident-response
description: Triage production incidents, limit impact, restore safely, and preserve evidence for follow-up.
---

# Production incident response

## Use when
An alert, customer report, security signal, or availability/data-integrity issue may affect production users.

## Inputs
Incident signal, affected service/environment, owner/on-call path, runbooks, recent changes, severity policy, and recovery constraints.

## Workflow
1. Acknowledge and establish incident lead, communication channel, scope, and severity using local policy.
2. Confirm impact with trusted telemetry; preserve timestamps and evidence while minimizing sensitive data.
3. Contain safely: disable risky feature, rate-limit, isolate, or roll back if evidence supports it; avoid speculative destructive changes.
4. Communicate status, customer impact, and next update cadence through approved channels.
5. Restore service/data integrity; verify health and critical user journeys after mitigation.
6. Monitor for recurrence; preserve audit/log evidence under retention policy.
7. Write a blameless timeline, cause/contributors, recovery evidence, and owned follow-up actions.

## Deliverables and checks
Incident log, impact/status updates, containment and recovery evidence, `library/templates/INCIDENT_REPORT.md`, and tracked follow-ups. Verify rollback did not corrupt data and privacy/security owners were engaged when relevant.

## Common mistakes
Deleting evidence; communicating unconfirmed cause; retrying destructive operations; treating rollback as complete without data checks; publishing sensitive logs.
