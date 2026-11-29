---
name: 22-background-jobs
description: Design bounded, observable background work and scheduled tasks with safe retry semantics.
---

# Background jobs, queues, and schedules

## Use when
Work is slow, retryable, scheduled, bursty, or should survive a client disconnect.

## Inputs
Job purpose, latency target, payload/data sensitivity, throughput, ordering, duplicate tolerance, retry policy, and operator needs.

## Workflow
1. Confirm asynchronous work is needed; keep simple short work synchronous.
2. Define job schema/version, ownership, idempotency key, state transitions, and completion/failure contract.
3. Bound payload size, concurrency, execution time, retry count, backoff, and dead-letter retention.
4. Make handlers idempotent and safe under at-least-once delivery; prevent duplicate side effects.
5. Add authorization at enqueue and execution boundaries; avoid secrets/large private data in queue payloads.
6. Add metrics/log correlation, queue age alerts, replay/runbook, and graceful shutdown.
7. Test duplicate delivery, timeout, poison messages, partial failure, cancellation, and schedule timezone/DST rules.

## Deliverables and checks
Job contract/state diagram, bounded configuration, monitoring/runbook, and failure-path tests. Verify resource ownership and retention.

## Common mistakes
Assuming exactly-once execution; infinite retries; unbounded fan-out; silent job loss; scheduling by ambiguous local time.
