# Best Memories — Jordan Tours Website

## Overview
A multilingual (EN/AR/FR/ES) tourism website for private tour guides and drivers in Jordan. Features tours, destinations, guides, gallery, contact, and WhatsApp booking.

## Tech Stack
- React 19 + Vite 7 (frontend, `src/`)
- Hono + tRPC backend (`api/`), served through Vite dev server plugin
- Drizzle ORM with Replit's built-in PostgreSQL (`db/`)
- Tailwind CSS + Radix UI components

## Authentication
- Replit Auth (OIDC) — visitors sign in with Google, Apple, GitHub, or email
- Backend flow in `api/auth/replit.ts`: `/api/login` starts the flow, `/api/oauth/callback` completes it
- Session is a JWT cookie signed with `SESSION_SECRET` (`api/auth/session.ts`)
- Originally used Kimi OAuth + MySQL (imported project); migrated 2026-07 to Replit Auth + Postgres

## Business Facts (single source of truth: `src/data/business.ts`)
- Name: Best Memories Tour Guides & Drivers — Amman, Jordan
- Domain: bestmemories.tours · Email: info@bestmemories.tours
- Phone/WhatsApp: +962 79 654 4443 (wa.me/962796544443)
- Founded 2011 — business age is always computed via `yearsInBusiness()`, never hardcoded
- sameAs: TripAdvisor (d26456508) + Google Maps

## Languages
- 7 UI languages: EN/AR/FR/ES/ZH/IT/PT (`src/i18n/*.ts`), localStorage toggle
- Arabic URL pages: `/ar`, `/ar/tours`, `/ar/destinations`, `/ar/contact` (RTL, hreflang-paired with EN; `ArabicRoute` wrapper + entry-server set lang by URL prefix)

## SEO / GEO / AIO (see docs/seo-audit-log.md)
- Build-time SSR prerendering: `src/entry-server.tsx` + `scripts/prerender.mjs` → static HTML per route in `dist/public/<route>/index.html` (46 pages)
- Per-page titles/descriptions/canonicals/OG/JSON-LD defined in `src/seo/routes.ts` (@id graph: TouristInformationCenter w/ AggregateRating 4.9/120 + geo/hasMap/payments, TouristTrip+FAQPage per tour, TouristAttraction per destination, Person per guide, BlogPosting per article, BreadcrumbList everywhere)
- Detail pages: 12 tours `/tours/[slug]` (`src/data/tour-details.ts`), 15 destinations `/destinations/[slug]` (`src/data/destination-details.ts`), blog `/blog` + 6 posts (`src/data/blog.ts`)
- `public/robots.txt` (AI bots allowed, `Disallow: /*?*`), `public/llms.txt`, auto `sitemap.xml` at build
- Production serving (`api/lib/vite.ts`): prerendered routes, real HTTP 404 via `404.html` (noindex), security headers
- index.html head between `<!-- seo:head:start/end -->` markers is replaced per-route at build — keep markers intact

## Culinary Trips
- `/culinary-experiences`: 18 food experiences from `culinary_experiences` table (schema in `db/schema.ts`), lazily self-seeded on first API request from `db/culinary-seed.ts` (shared with frontend as prerender/SSR fallback so static HTML has real cards)
- Page `src/pages/CulinaryExperiences.tsx`: 4 combined filters (city/dish/origin/min-rating), detail modal (not a route — avoids prod 404 on non-prerendered URLs) with WhatsApp booking + Google Maps + related tour links
- Nav item "Culinary Trips" + homepage preview section; English-only page (not locale-prefixed)
- NOTE: never import files under `api/` from frontend code — the /api URL prefix is intercepted in dev; shared code goes in `db/`

## Contact Flow
- Contact form saves to `contact_messages` (incl. phone), opens WhatsApp, and emails info@bestmemories.tours via Resend connector (`api/lib/email.ts`; logs a warning if Resend not connected)

## Running
- Workflow "Start application" runs `npm run dev` (Vite on port 5000)
- Schema changes: edit `db/schema.ts`, then `npm run db:push`
- Production build: `npm run build`, then `npm start`
- Publishing: autoscale deployment, build `npm run build`, run `npm run start`

## User Preferences
(none recorded yet)
