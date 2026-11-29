---
name: 23-caching-performance
description: Measure bottlenecks and choose cache boundaries with explicit freshness and invalidation rules.
---

# Caching and performance optimization

## Use when
Measured latency/cost/throughput is unacceptable and repeated work or expensive reads are evidenced.

## Inputs
Baseline traces/metrics, freshness requirements, data ownership, traffic shape, cache infrastructure, and consistency needs.

## Workflow
1. Measure end-to-end latency and locate the bottleneck before selecting an optimization.
2. Define cache key, scope, TTL/freshness, invalidation, stale behavior, and privacy boundary.
3. Avoid caching user-specific/private data under shared keys; include tenant and permission dimensions where required.
4. Bound memory, item size, TTL, stampede concurrency, and fallback work.
5. Implement one measured change; compare under representative load and failure conditions.
6. Monitor hit rate, evictions, stale reads, errors, and origin load; document purge/recovery steps.

## Deliverables and checks
Baseline, cache policy, implementation, test evidence, and invalidation strategy. Check authorization, stale data consequences, outage behavior, and memory bounds.

## Common mistakes
Adding a cache without invalidation; optimizing averages while ignoring tail latency; caching secrets; treating cache as durable storage.
