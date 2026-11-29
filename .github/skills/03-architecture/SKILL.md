---
name: 03-architecture
description: "Choose an architecture and stack based on the problem, not habit."
---

# Architecture and technology selection

## Procedure
1. Read the confirmed requirements, scale assumptions, integrations, data sensitivity, team skills, budget and hosting constraints.
2. Compare the simplest viable architecture with alternatives. Consider managed services before operating infrastructure yourself.
3. Select stack by fit: language/runtime, frontend, backend, database, auth, storage, queues, AI provider, observability and deployment.
4. Define system boundaries, component responsibilities, data flows and trust boundaries.
5. Define API contracts, domain models, persistence strategy, error conventions and versioning needs.
6. Identify security, privacy, reliability, cost and operational risks.
7. Record major choices and trade-offs in short ADRs. Avoid speculative microservices and premature abstractions.
8. Validate the riskiest assumption with a small spike or prototype.

## Output
Architecture diagram or written flow; stack decision with alternatives; data model; API contracts; security boundaries; deployment shape; risks; ADRs.
