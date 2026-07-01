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

## Running
- Workflow "Start application" runs `npm run dev` (Vite on port 5000)
- Schema changes: edit `db/schema.ts`, then `npm run db:push`
- Production build: `npm run build`, then `npm start`
- Publishing: autoscale deployment, build `npm run build`, run `npm run start`

## User Preferences
(none recorded yet)
