# SEO Strategy

## In scope
- Public marketing pages
- Tour listing and tour detail pages
- Destination listing and destination detail pages
- Blog listing and blog post pages
- Guides, gallery, contact, custom-tour, and Arabic public routes
- Crawlability, indexation, structured data, social sharing, and AI crawler visibility

## Out of scope
- Authenticated flows and signed-in user areas
- Admin or internal-only tooling
- API endpoints except where they affect crawlability or SEO-serving behavior

## Target audience
- Travelers researching private tours and local guides in Jordan
- Multilingual visitors comparing Petra, Wadi Rum, Dead Sea, Jerash, Amman, Aqaba, and custom itineraries

## Primary keywords
- private Jordan tours
- Jordan tour guides
- Petra tour
- Wadi Rum tour
- Dead Sea tour
- Jordan travel guide

## Current rendering posture
- Public pages are build-time prerendered to static HTML through the Vite SSR entry and prerender script.
- English is crawlable across the full public route set.
- Arabic is crawlable only on `/ar`, `/ar/tours`, `/ar/destinations`, and `/ar/contact`.
- French, Spanish, Chinese, Italian, and Portuguese currently exist as client-side language toggles, not as URL-addressable localized pages.

## Dismissed categories
- (None yet)
