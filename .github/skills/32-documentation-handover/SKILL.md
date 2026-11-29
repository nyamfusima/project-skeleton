---
name: 32-documentation-handover
description: Produce accurate, maintainable technical documentation and operational handover.
---

# Technical documentation and handover

## Use when
Introducing architecture, onboarding maintainers, releasing a system, or transferring operational ownership.

## Inputs
Repository state, intended readers, verified commands, architecture/contracts, owners, and operational procedures.

## Workflow
1. Inspect implementation/configuration; treat code and runtime as the source of truth.
2. Identify readers and the task they need to complete; organize docs by those tasks.
3. Document setup, prerequisites, environment variable names (never values), data flows, contracts, decisions, and known limitations.
4. Write runbooks with trigger, diagnosis, safe actions, escalation, rollback, and verification.
5. Verify links, examples, commands, versions, and paths against repository contents.
6. Assign owner/review trigger to operational docs; remove duplicated or stale guidance.

## Deliverables and checks
Updated docs, handover checklist, and exact verification record. Check no secrets/PII, unsupported claims, dead links, or ambiguous destructive steps.

## Common mistakes
Documenting intended architecture as implemented; copying the same policy everywhere; claiming unrun commands work.
