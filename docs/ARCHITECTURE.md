# Architecture

```mermaid
flowchart TD
    U[User] --> FE[React + TypeScript]
    FE --> API[FastAPI]
    API --> S[Application / service layer]
    S --> V[Validation and business rules]
    S -. optional .-> LLM[LLM provider adapter]
    LLM --> V
    V --> API
    API --> FE
```

Frontend owns presentation and API calls. FastAPI owns request validation, server-side policy, orchestration and response shaping. Services own reusable business logic. Provider-specific LLM code should be isolated behind an adapter.

Not included by default: authentication, database, queue, observability vendor or cloud deployment. Add only when the brief justifies them. For production, assess authorization, persistence/migrations/backups, rate limiting, secret management, logs/traces/metrics, LLM evaluation/cost/latency monitoring and data retention.
