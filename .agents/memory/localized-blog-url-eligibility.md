---
name: Localized blog URL eligibility
description: The publishing rule that keeps localized blog navigation aligned with crawler-visible routes.
---

A locale-prefixed blog detail URL is valid only when that article has a full body translation for the locale. Otherwise, cards and related links must use the English canonical, and unsupported locale detail requests must not render fallback English content.

**Why:** Localized blog indexes can display translated UI around English-only articles, but exposing language-prefixed detail links without matching prerendered routes creates duplicate-content and crawler-consistency problems.

**How to apply:** Whenever adding blog articles or translations, use the same full-body eligibility check for SEO route generation, index cards, related-article links, detail rendering, and language switching.