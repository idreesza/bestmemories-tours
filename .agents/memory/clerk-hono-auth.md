---
name: Clerk authentication on Hono
description: The server-side Clerk integration pattern for this Hono and tRPC application.
---

Use `@clerk/backend` request authentication in Hono middleware/context rather than mounting
`@clerk/express`. Resolve the publishable key from the request hostname with
`publishableKeyFromHost(host, fallbackKey)` so development and custom-domain requests use the
same host-aware behavior as Clerk's Express template.

**Why:** This project serves its API through Hono's Fetch interface, so Express request/response
middleware cannot be mounted without changing the server architecture.

**How to apply:** Keep browser auth cookie-based. Verify the request before tRPC protected
procedures, derive the local-user bridge from `sessionClaims.userId`, and reserve `auth.userId`
for Clerk API calls only.