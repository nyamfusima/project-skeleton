# Project readiness checklist

Tailor to project scope. Mark N/A with a reason; mark unverified honestly.

## Product and design
- [ ] Users, problem, outcome, MVP, non-goals and acceptance criteria are explicit.
- [ ] Functional/non-functional requirements and assumptions are distinguished.
- [ ] User journeys, content hierarchy and responsive/accessibility needs are understood.

## Engineering
- [ ] Stack/architecture decisions fit constraints and have tradeoffs recorded.
- [ ] API, data entities, ownership, error behavior and migrations are documented where applicable.
- [ ] Secrets use protected configuration; `.env.example` contains placeholders only.
- [ ] External inputs, authorization, abuse limits, data privacy and AI trust boundaries are addressed.
- [ ] Relevant agents/skills and project-specific assistant rules are selected without duplication.

## Quality and operations
- [ ] Important business logic and negative paths have tests.
- [ ] CI checks match the actual stack and lockfiles.
- [ ] UI has meaningful loading/empty/error/success states and keyboard/responsive review.
- [ ] Deployment prerequisites, migration sequence, health/smoke checks and rollback are defined.
- [ ] Monitoring, backup/recovery, incident owner and documentation handover are proportionate.
- [ ] Commands, links, workflows, and claims were verified or marked unverified.
