---
name: 08-bug-hunting
description: "Find reproducible defects through systematic exploration."
---

# Bug hunting and adversarial exploration

## Mindset
Assume happy-path tests are insufficient. Explore boundaries, invalid states, concurrency, permissions and interrupted workflows. Do not make speculative claims: prove each defect.

## Procedure
1. Read requirements, architecture, recent diffs and existing tests.
2. Identify high-risk flows, trust boundaries and state transitions.
3. Probe invalid/missing/oversized inputs, stale state, duplicate submits, refresh/back navigation, timeouts, retries, race conditions and partial failures.
4. Test roles, resource ownership, tenant isolation and direct API access.
5. Inspect browser console/network, server logs and database side effects where available.
6. Reproduce each issue with the smallest reliable sequence.
7. Record severity, impact, environment, preconditions, exact steps, expected vs actual behavior, evidence and likely area.
8. Do not patch a bug before documenting/reproducing it unless asked to fix immediately. After a fix, add a regression test.

## Output
Prioritised defect report with reproducible steps, evidence, severity and regression-test recommendation.
