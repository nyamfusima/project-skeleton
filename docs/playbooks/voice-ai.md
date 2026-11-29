# Voice AI application

- **Typical architecture:** telephony/browser audio, streaming transport, speech detection/transcription, dialogue/orchestration, model/tools, synthesized audio, consent and call-state events.
- **Skills:** AI architecture, agentic systems, tool calling, AI evaluation/security, integrations, background jobs, frontend/browser testing, observability.
- **Agents:** Product Manager, Architect, UX/UI, Backend, AI Engineer, API Security Reviewer, QA, AI Evaluator, Performance, DevOps.
- **Security:** inform users where required, minimize/secure recordings and transcripts, control tool actions, protect phone identifiers, prevent spoofing and set retention.
- **Testing:** noisy accents/environments, interruptions/barge-in, latency, silence/timeouts, handoff, consent, tool authorization, disconnect/retry and representative speech evaluation.
- **Infrastructure:** streaming-capable runtime, provider limits, regional data review, call observability, graceful fallback/human transfer and cost caps.
- **Failure points:** slow turn-taking, unsafe transcription assumption, no interruption handling, excess recording retention, tool actions from ambiguous speech.
