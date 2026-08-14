---
name: SEO / prerender architecture
description: How meta tags, JSON-LD and static HTML are produced on bestmemories.tours — and what that means when adding pages
---

- There is NO client-side meta/title system (no Helmet, no usePageMeta hook). All titles, meta descriptions, JSON-LD and hreflang come exclusively from `src/seo/routes.ts`, consumed by `scripts/prerender.mjs` at build time, which writes static HTML per route + sitemap into `dist/public`.
- **How to apply:** every new page needs (1) a React route in `src/App.tsx`, (2) an `SeoRoute` entry in `src/seo/routes.ts`, or it ships with no meta and is missing from prerender/sitemap. Dev server serves the SPA shell only — verify crawler-facing HTML by grepping `dist/public/<path>/index.html` after `npm run build`, not by curling the dev server.
- Locale-prefixed URLs (/ar/..., /fr/...) exist only for pages listed in `localizedBasePaths` (src/i18n/index.ts) + localized routes in App.tsx + seo/routes.ts. Blog AND destination detail pages ARE fully localized (blog bodies in src/data/blog-i18n/bodies/<lang>.ts; destination content in src/data/destination-i18n/<lang>.ts, keyed by slug; routes/hreflang generated per language in blogPostRoutes/destinationRoutes). Tour details remain English-only; Header `localizePath` falls back to the English URL for those.
- **Why:** the site had prior SPA-rendering SEO problems; the prerender pipeline is the fix. Schema must exactly match visible text (validated by grepping built HTML).
