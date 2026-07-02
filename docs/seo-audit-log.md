# SEO / GEO / AIO Audit Log — bestmemories.tours

Implementation of the Master Website Build Guide v2. Last updated: 2026-07-02.

## Implemented

### Prerendering & Indexable HTML
- Full React SSR prerendering at build time (`scripts/prerender.mjs` + `src/entry-server.tsx`).
- Routes prerendered to static HTML: `/`, `/tours`, `/destinations`, `/guides`, `/gallery`, `/contact`, `/custom-tour`, `/login` (noindex).
- Page content (H1, body copy) is present in static HTML — no JS required for crawlers.
- Production server (`api/lib/vite.ts`) serves each prerendered file for its route, with trailing-slash normalization.

### Per-page Meta & Canonicals
- Unique `<title>` (≤ ~60 chars) and `<meta name="description">` (~150–160 chars) per page, defined in `src/seo/routes.ts`.
- Unique self-referencing `<link rel="canonical">` per page (absolute URLs on https://bestmemories.tours).
- OpenGraph + Twitter Card tags per page with absolute image URLs.
- `/login` and 404 page carry `noindex, nofollow`.

### Structured Data (JSON-LD in static HTML)
- Single `@graph` per page with stable `@id`s:
  - `TouristInformationCenter` (`/#business`) — NAP: "Best Memories Tour Guides & Drivers", Amman, JO; phone +962796544443; email info@bestmemories.tours; foundingDate 2011; sameAs → TripAdvisor (d26456508) + Google Maps; availableLanguage ×7.
  - `WebSite` (`/#website`).
  - `WebPage` (per page `#webpage`) + `BreadcrumbList` on subpages.
- Per guide: **no FAQPage schema** (deprecated for rich results) and **no AggregateRating** (no on-page verifiable rating source).

### Crawling & AI Discovery
- `public/robots.txt`: allows all major AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, etc.), `Disallow: /*?*` to block parameter URLs, `Disallow: /login`, sitemap reference.
- `sitemap.xml` auto-generated at build time from the route registry (indexable routes only, with lastmod).
- `public/llms.txt`: business facts, page index, and services for LLM consumption.

### Content & Accuracy
- H1 on homepage is search-aligned: "Private Jordan Tours with Local Guides & Drivers".
- Business age is computed dynamically from founding year 2011 (`yearsInBusiness()` in `src/data/business.ts`) — never hardcoded.
- Stats verified with owner: 500+ guests, 15+ destinations, founded 2011.
- NAP consistent everywhere: sourced from a single constants file (`src/data/business.ts`).
- Gallery images use descriptive geo-keyword filenames (e.g. `petra-treasury-al-khazneh-jordan-private-tour.jpg`) and location-rich alt text.

### Technical
- Real 404s: unknown routes return HTTP 404 with a prerendered, noindexed 404 page (no soft-404 SPA fallback).
- Security headers on all production responses: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, Strict-Transport-Security.

## Decisions & Deviations

- **No hreflang / language URLs**: The site's 7 languages are a client-side toggle stored in localStorage — there are no per-language URLs, so hreflang would be invalid. Prerendered HTML is English (the default). If per-language URLs (e.g. `/ar/...`) are added later, add hreflang + per-language prerenders then.
- **`/login` prerendered but noindexed** and excluded from sitemap + disallowed in robots.txt (utility page, no search value).
- **OG image**: uses existing hero photography per page; a dedicated 1200×630 branded OG image can be added later.

## Verification (2026-07-02)
- `npm run build` prerenders 8 pages + 404.html + sitemap.xml.
- Prerendered HTML verified to contain: unique title/description/canonical, robots directive, full JSON-LD graph, and rendered H1/body content.
