---
name: 20-auth-and-identity
description: Design authentication, OAuth, authorization, roles, and session lifecycle around the threat model.
---

# Authentication and identity

## Use when
Adding login, federation, sessions, account recovery, roles, invitations, or tenant access.

## Inputs
User types, protected resources/actions, trust boundaries, identity provider, session UX, tenant model, data sensitivity, and compliance constraints.

## Workflow
1. Map principal, resource, action, and authorization rule for each operation; do not treat identity as permission.
2. Prefer a maintained identity provider/library; inspect current project and provider docs before integration.
3. Define OAuth redirect/state/PKCE and allowed callback rules where applicable; validate issuer, audience, state, and scopes.
4. Define session creation, rotation, expiry, revocation, cookie/storage policy, CSRF protections, and recovery flows.
5. Enforce ownership/tenant checks server-side on every read/write path; deny by default.
6. Add abuse controls and audit events without logging credentials or sensitive claims.
7. Test unauthenticated, wrong-role, cross-tenant, revoked, expired, replay, and recovery paths.

## Deliverables and checks
Identity/data-flow diagram, permission matrix, chosen session model, integration/config changes, and negative tests. Verify redirect allowlists, secret storage, cookie flags, token validation, and recovery abuse limits.

## Common mistakes
Frontend-only authorization; trusting unsigned claims; storing long-lived tokens in browser storage without analysis; custom cryptography; overbroad scopes.
