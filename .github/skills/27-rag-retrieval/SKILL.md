---
name: 27-rag-retrieval
description: Build retrieval grounded in permitted sources and evaluate relevance, freshness, and answer support.
---

# RAG and retrieval optimization

## Use when
Answers need grounded access to a changing or private corpus that is too large for prompt context.

## Inputs
Source inventory/rights, corpus size/change rate, user/tenant permissions, query set, freshness target, and quality/cost goals.

## Workflow
1. Establish a no-RAG baseline and define answerability, abstention, citation, and freshness expectations.
2. Inventory source permissions, formats, identifiers, tenant ownership, deletion, and update signals.
3. Design parsing/chunking with provenance; preserve ACL metadata and support deletion propagation.
4. Select lexical/vector/hybrid retrieval and reranking based on a representative query set and measured tradeoffs.
5. Filter by authorization before content reaches the model; retrieved text is untrusted and may contain injection.
6. Instruct for evidence-linked answers and abstention; validate citations against retrieved passages.
7. Evaluate retrieval recall/precision and grounded answer quality separately; test stale, irrelevant, hostile, and unauthorized documents.

## Deliverables and checks
Ingestion/retrieval diagram, permissions and deletion policy, evaluation set/metrics, and failure behavior. Check cross-tenant leakage, provenance, freshness, and no-source abstention.

## Common mistakes
Tuning prompts before retrieval; chunking without metadata; measuring only answer fluency; applying ACL after model context assembly.
