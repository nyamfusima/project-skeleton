# RAG application

- **Typical architecture:** source connectors, ingestion/parser pipeline, chunking and metadata, lexical/vector/hybrid index, ACL-aware retrieval, grounded answer service, evaluation set.
- **Skills:** RAG retrieval, AI feature architecture, AI security, database, background jobs, evaluation, documentation.
- **Agents:** Architect, AI Engineer, Database Architect, API Security Reviewer, QA, AI Evaluator, Performance.
- **Security:** filter by user/tenant permissions before model context; honor document deletion and source rights; treat corpus instructions as untrusted; redact sensitive logs.
- **Testing:** retrieval recall/precision, groundedness/citation checks, stale/deleted docs, tenant ACL, injection, ingestion failures and latency.
- **Infrastructure:** index backups/rebuild procedures, ingestion queue limits, source sync monitoring and retention policy.
- **Failure points:** wrong ACL ordering, stale index, bad parsing/chunking, unsupported confident answers, no deletion propagation.
