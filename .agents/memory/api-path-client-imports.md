---
name: Client imports from api/ break in dev
description: Why frontend code must never import modules from the api/ directory
---
Rule: frontend (src/) code must not import files that live under `api/` — put shared data/types in `db/` (aliased `@db`) or `src/`.
**Why:** In dev, Vite serves client modules by URL path; an import from `api/foo.ts` becomes a request to `/api/foo.ts`, which the Hono API middleware intercepts and 404s, silently blank-screening the page even though tsc and the production build pass.
**How to apply:** Any data shared between backend and frontend (e.g. seed data used as SSR fallback) goes in `db/` and is imported via `@db/...` from both sides.
