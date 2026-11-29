---
name: 13-data-and-database
description: "Design schemas and migrations that protect data integrity."
---

# Data modelling and database changes

## Procedure
1. Identify entities, ownership, lifecycle, cardinality, sensitivity and retention requirements.
2. Define keys, constraints, indexes and relationships based on access patterns.
3. Enforce tenant/owner boundaries and least-privilege database roles.
4. Write reversible or safely forward-compatible migrations where possible.
5. Consider nullability, uniqueness, concurrency, transactions and idempotency.
6. Avoid destructive migrations without a backup, rollout and rollback plan.
7. Test migrations against representative data and document operational steps.

## Output
ERD/schema description, migration, indexes/constraints, access policy, data lifecycle and migration test plan.
