# Localized indexing review

**Reviewed:** 2026-10-17  
**Scope:** Localized adventure hubs and blog hubs/articles, based on the current source and production prerender build.

## Search Console limitation

The workspace has no Google Search Console connection or matching integration available. I could not inspect the affected URLs' URL Inspection reports, Google-selected canonicals, crawl dates, live-test results, or indexed page screenshots. The conclusions below are a code/build audit, not a claim about what Google saw or why a specific URL was excluded.

## Findings

### Localized adventure pages

- The seven `/[locale]/adventures` hub routes are present in the sitemap and prerender to static HTML with `index, follow`, a locale-specific title, a self-canonical, and reciprocal `hreflang` alternates.
- The hub renders 27 activity cards with translated titles and short descriptions. All 27 activities also have translated long descriptions and inclusions in each of Arabic, French, Spanish, Chinese, Italian, and Portuguese.
- Representative French and Chinese hub HTML contains a localized `<html lang>`, a single H1, 36 paragraphs, and 69 internal links. No missing-render or link-discovery problem appeared in the generated HTML.
- Some shared card metadata remains English (`location`, `duration`, and `bestTime`); that is a localization-quality gap, but not enough evidence to justify consolidating otherwise substantially translated pages.

**URL decision:** Keep `/adventures` and all seven localized adventure hubs and detail-page variants indexable. The source currently provides real translated content for these pages, and the generated routes have self-canonicals and language alternates.

### Localized blog hubs and articles

- There are 67 blog articles. Full translated bodies and translated card copy exist for 53 Arabic, 54 French, 55 Spanish, 53 Chinese, 53 Italian, and 54 Portuguese articles.
- Each localized blog hub currently lists all 67 articles. For 12–14 articles per language, both the card title and excerpt fall back to English; the card points to the English article URL. This is consistent across all six non-English locales and is a code-fixable quality issue: the localized landing page presents English-only items as part of its localized selection.
- The hub still has substantial localized content. A representative French hub prerenders with its own title and canonical, `index, follow`, one H1, and 109 internal links.
- Localized article URLs are emitted only for locales with a full translated body. The representative French article `/fr/blog/where-is-amman-located` prerenders with French body content, a self-canonical, and language alternates. `/fr/blog/jordan-travel-guide` correctly advertises only English and French alternates.
- An unsupported localized article URL such as `/fr/blog/language-spoken-in-jordan` is not prerendered or listed in the sitemap. The production server returns its normal not-found response; localized cards instead use the English URL.

**URL decision:**

- Keep `/blog` and `/[locale]/blog` indexable. The localized hubs have translated page copy and enough localized articles to stand on their own; do not consolidate them solely because some cards are English.
- Keep `/[locale]/blog/[slug]` indexable only where a full body translation exists. Keep the English `/blog/[slug]` as the indexable URL for articles without that translation.
- Do not create or retain separate indexable locale-prefixed URLs for English-only article bodies. If an older deployment exposed one of these URLs and it still receives visits or appears in Search Console, consolidate it with a direct redirect to the matching English article rather than serving duplicate English content at the localized URL.
- Improve the localized hub’s selection so it does not list English-fallback cards as localized recommendations. This is a plausible quality/relevance issue, not a proven cause of the reported indexing decisions.

## Rendering and crawl checks

The production build passed its 61 tests and generated the prerendered HTML and sitemap. Representative localized adventure, blog hub, and translated article HTML all contained the expected locale, title, canonical, robots directive, alternates, and rendered page content. No code-side robots, canonical, sitemap-presence, or server-rendering defect was found for those examples.

This does not establish HTTP status, Googlebot rendering, or Google's selected canonical on the live deployment. Those still require URL Inspection for the exact reported URLs. “Crawled - currently not indexed” is not resolved by changing robots directives, and the source audit cannot determine Google's final quality/indexing decision.
