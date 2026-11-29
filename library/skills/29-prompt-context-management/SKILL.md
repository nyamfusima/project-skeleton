---
name: 29-prompt-context-management
description: Manage prompts, context, and versions as testable product behavior.
---

# Prompt engineering and context management

## Use when
Model behavior depends on instructions, retrieved context, memory, or evolving prompt templates.

## Inputs
Task contract, representative cases, model/provider, context sources, privacy limits, and evaluation criteria.

## Workflow
1. Specify desired behavior, refusal/abstention, output schema, and failure cases before prompt wording.
2. Separate trusted system policy from user, retrieved, and tool content; label untrusted context clearly.
3. Include only relevant, authorized context; prioritize source and recency metadata.
4. Version prompts/templates with code and test changes; avoid runtime prompt edits without audit.
5. Build examples from representative and adversarial cases; measure behavior rather than relying on intuition.
6. Bound context and output tokens; define truncation and conversation summarization behavior.
7. Review for prompt injection, data leakage, conflicting instructions, and misleading confidence.

## Deliverables and checks
Versioned prompt, context assembly rules, evaluation cases, and rollout/rollback note. Check privacy, source attribution, prompt compatibility, and regression results.

## Common mistakes
Treating prompt wording as a security boundary; stuffing all history into context; relying on one happy-path example; silently changing prompts.
