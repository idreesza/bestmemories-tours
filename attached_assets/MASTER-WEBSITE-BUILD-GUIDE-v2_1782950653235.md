# MASTER WEBSITE BUILD GUIDE — v2.0
## SEO · GEO · AIO · Technical Architecture · Content · Local SEO · Launch Checklist
### Compiled from 6 production websites and 30 verified rules — Updated July 2026
### Sources: CraftsmanOnDemand · Titanium Garage Door · Purple Heart Limo · NW Towing · Moving.art · One World Van Lines

---

## HOW TO USE THIS DOCUMENT

Paste this entire document into Claude or any AI at the START of every new website project with this instruction:

> "Before writing a single line of code, read this entire document. Every item in it
> represents a real mistake made on a real live website that cost weeks of time and
> real money to fix after launch. Your job is to build this new site with ALL of these
> already solved from day one. Do not ship any page, component, schema block, redirect
> rule, robots.txt, sitemap, or config file that violates any item in this document.
> Do not invent specific numbers, prices, dates, review counts, or statistics without
> explicit owner confirmation — leave a clearly marked placeholder instead.
> After the build is complete, run the full verification checklist before launch."

---

## CRITICAL AI AGENT RULE — READ BEFORE EVERY SESSION

**Never invent specific numbers — pricing, statistics, review counts, founding dates,
square footage, years in business — without explicit owner confirmation. If data is
missing, leave a clearly marked placeholder like [OWNER TO CONFIRM: founding year].
This rule applies to every prompt, every session, every content task.**

This caused real damage on production sites:
- A blog post FAQ published invented pricing ($350-$700 for 1-2 bedroom move) despite explicit instruction not to invent numbers
- AggregateRating schema published "4.9/5 from 5,430 ratings" when the real review count was 12
- A placeholder bracket `[NEED: owner to provide local detail]` was quietly removed and published live

---

## MASTER QUICK REFERENCE — THE 15 MOST EXPENSIVE MISTAKES

Ranked by damage caused and time to fix. Every single one happened on a real site.

| Rank | Mistake | Time to fix | Real damage |
|------|---------|-------------|-------------|
| 1 | Pure SPA — no SSR/prerender | 3+ weeks | 174 pages not indexed for months |
| 2 | Hardcoded canonical in index.html overriding per-page canonicals | 3 weeks | Every page told Google it was a duplicate of the homepage |
| 3 | Catch-all rewrite rule overriding prerendered files | 1 week | All Googlebot traffic getting wrong content |
| 4 | Doorway pages — identical location content, city name swapped | 2 weeks | All location pages suppressed from rankings |
| 5 | Wrong git remote — code never reached deployed environment | Weeks | Fixes written, committed, pushed — site never changed |
| 6 | www subdomain not registered in hosting platform | Days to find | Google logging 405 errors, hurting crawl budget |
| 7 | Duplicate FAQPage or robots meta tag from two components | 2 days | GSC enhancement errors across every page |
| 8 | AI agent inventing numbers in schema and content | 1 day | AggregateRating penalty risk + false content live |
| 9 | H1 is a marketing slogan, not a search-aligned heading | Days | Half of on-page relevance signal wasted |
| 10 | Business name/address inconsistency across schema and directories | 1 day | NAP mismatch splitting entity signals |
| 11 | Missing VideoObject schema for background video | Ongoing | Zero video impressions for 22+ days |
| 12 | No post-service review request workflow | Never fixed | 12 reviews after 13 years — unrankable in local pack |
| 13 | No persistent SEO audit log | Every session | Same canonical bug flagged three separate times |
| 14 | AggregateRating schema without real reviews | Penalty risk | Manual action from Google possible |
| 15 | Placeholder text published live | Embarrassing | Visible to visitors and Googlebot |

---

# PART 1 — BEFORE YOU WRITE A SINGLE LINE OF CODE

---

## CHAPTER 1: CREATE THE SEO AUDIT LOG FIRST

### 1.1 Create docs/seo-audit-log.md before anything else

**The mistake:** Without a persistent log, the same canonical bug was flagged three separate times across different audit sessions on the same site. AI agents have no memory between sessions — they rediscover the same issues from scratch every time.

**The rule:** Create `docs/seo-audit-log.md` (excluded from public routing and sitemap) before writing any code. Every AI agent must read this file at the start of every SEO task and append to it after completing each task.

```markdown
# SEO Audit Log — [Business Name]

## Company Profile
- Business name (exact legal): 
- Founding year (owner-confirmed): 
- Primary address (master record): 
- Phone (canonical format): 
- Primary domain: 
- GBP listing URL: 

## Standing Decisions — Do Not Re-Raise Without New Evidence
- Trailing slash convention: [with / without]
- www vs non-www: 
- URL format (clean URLs or .html): 

## Fixed & Verified (with dates)
- [date] Fixed: canonical tag bug — self-referencing per-page now
- [date] Fixed: www redirect configured in Vercel

## Open Items — Carry Forward Until Resolved
- [ ] GBP hours need owner confirmation
- [ ] Founding year on About page needs verification

## Standing Rules — Apply to Every Task, Every Session
- Never invent specific numbers without owner confirmation
- Never publish placeholder text
- Always verify live after every deploy
```

---

## CHAPTER 2: DNS & HOSTING SETUP

---

### 2.1 Configure ALL domain variants from day one

**The mistake:** `www.moving.art` sat parked at Namecheap's parking server for months, returning 405 errors. Google logged it as "Blocked due to other 4xx issue" — actively hurting crawl budget. Finding it took weeks. Fixing it took 5 minutes.

**The rule:** On day one, set up ALL of these before writing any code:
- Apex domain (`yourdomain.com`) → pointing to your hosting
- www subdomain (`www.yourdomain.com`) → CNAME to apex or same hosting
- HTTP → HTTPS redirect at the hosting/DNS level
- www → non-www redirect (or the reverse — pick ONE and enforce everywhere)

**Verify immediately:**
```bash
curl -sI http://www.yourdomain.com/       # Must 301 to https://
curl -sI http://yourdomain.com/           # Must 301 to https://
curl -sI https://www.yourdomain.com/      # Must 200 or 301 to non-www
curl -sI https://yourdomain.com/          # Must 200
```

---

### 2.2 Register BOTH domain variants in your hosting platform as separate custom domains

**The mistake:** After fixing DNS for `www.moving.art`, TLS still failed because Replit never provisioned a certificate for the www variant. DNS pointing somewhere and that somewhere *accepting* the connection are two separate problems.

**The rule:** In Vercel, Netlify, Replit, or any hosting platform:
- Add BOTH `yourdomain.com` AND `www.yourdomain.com` as separate custom domains
- Each needs its own TLS certificate — they are NOT automatic from each other
- Test TLS immediately: `curl -sI https://www.yourdomain.com/`

---

### 2.3 Configure your git remote correctly from day one

**The mistake:** Replit's workspace only knew about its own internal `gitsafe-backup` remote. Every `git pull` said "Already up to date" while GitHub had 8+ critical commits Replit had never seen. Code was written, committed, pushed for weeks — the live site never changed.

**The rule:**
```bash
# If using Replit:
git remote add github https://github.com/yourusername/your-repo.git
git fetch github
git push github main

# After EVERY deploy — verify the change actually went live:
curl -s https://yourdomain.com/ | grep "text you just changed"
# Never trust "Published" or "Build Succeeded" messages alone
```

---

### 2.4 Decide your URL format before writing any code

**The mistake:** Sites rebuilt with new URL schemes without retiring old ones created hundreds of redirect chains and orphaned pages that clogged GSC for months.

**Decide these three things first and put them in the SEO audit log:**
1. Clean URLs (`/about`) or with extensions (`/about.html`) — never mix
2. Trailing slash (`/about/`) or no trailing slash (`/about`) — pick one, enforce everywhere
3. www or non-www as canonical

**The trailing slash routing bug:** In Vite/React SPAs, `/page/` (with trailing slash) and `/page` (without) must both route to the correct page. Generate rewrite rules for BOTH variants at build time:
```javascript
// In gen-rewrites.mjs
for (const route of routes) {
  rewrites.push({ from: route, to: `${route}.html` });
  rewrites.push({ from: `${route}/`, to: `${route}.html` });
}
```

---

## CHAPTER 3: TECH STACK DECISION

---

### 3.1 NEVER build a pure client-side SPA for a business website

**The mistake:** `titaniumgaragedoor.com` was built as a React SPA. Googlebot received only a `<title>` tag on every URL — no body content, no headings, no schema. 174 pages sat in "Discovered — not indexed" for months.

**The rule:** Every page must return full HTML on the first HTTP request with zero JavaScript required.

| Use case | Recommended stack |
|----------|------------------|
| Marketplace / complex app | Next.js 16 App Router + Vercel ✅ |
| Content/marketing site | Astro or Next.js SSG ✅ |
| Business landing page | Astro or Next.js ✅ |
| Blog | Next.js or Astro ✅ |
| ❌ Never for business | Create React App, Vite SPA without prerender |

**Verify Google sees your content:**
```bash
curl -A "Googlebot" https://yourdomain.com/your-page | grep -i "h1\|phone\|title"
# Must return real content — not just a <title> tag
```

---

### 3.2 Prerendered HTML must contain REAL content — not loading skeletons

**The mistake:** The `/faq` page was prerendering a loading skeleton instead of real Q&A content. FAQPage schema was added but the initial HTML shown to crawlers was empty.

**The rule:** Every public page must output real visible content in the prerendered/static HTML — not a loading state filled in client-side after hydration.

**Verify the prerendered file, not the browser render:**
```bash
grep -i 'your expected content' dist/public/faq/index.html
# Must return real content, not a skeleton component
```

---

### 3.3 Static asset folders cannot share names with page routes

**The mistake:** `public/gallery/` image folder collided with the `/gallery` route. The static server 301-redirected `/gallery` to `/gallery/` (a real folder), which had no matching route and fell through to the homepage.

**The rule:** Never name a static asset folder the same as a page route.
- ❌ `public/gallery/` + route at `/gallery`
- ✅ `public/gallery-images/` + route at `/gallery`

If old image URLs are already indexed in Google Images, add a legacy rewrite for them.

---

### 3.4 Blog category/archive routes must validate that the slug exists

**The mistake:** The blog accepted any string in the category URL slot and rendered it as an indexable page. Any crawler probing random paths could generate unlimited duplicate archive pages.

**The rule:** Every route that accepts a dynamic slug must validate it against a known list and return a real HTTP 404 for anything that doesn't exist. Never render an unknown slug as a 200 page.

---

### 3.5 Paginated archives: noindex but follow — never noindex + nofollow

**The mistake:** Paginated blog pages used `noindex, nofollow` — Googlebot could not follow links to older posts from page 2 onward. Older posts had reduced discovery and weaker internal link equity.

**The rule:**
```html
<!-- WRONG — blocks link equity to older posts -->
<meta name="robots" content="noindex, nofollow">

<!-- CORRECT — excludes from index but allows link-following -->
<meta name="robots" content="noindex, follow">
```

---

### 3.6 Never require runtime environment variables at build time

**The mistake:** `vite.config.ts` threw an error if `PORT` was missing. Builds failed silently. Replit reported "Published" while serving stale content for days.

```typescript
// WRONG — throws on build:
const port = process.env.PORT;
if (!port) throw new Error("PORT required");

// CORRECT — always has a default:
const port = process.env.PORT ? Number(process.env.PORT) : 3000;
```

---

# PART 2 — WHILE YOU ARE BUILDING

---

## CHAPTER 4: CANONICAL TAGS — THE MOST DAMAGING SINGLE BUG

---

### 4.1 The canonical tag — the #1 most damaging bug ever encountered

**The mistake:** `index.html` had a hardcoded `<link rel="canonical" href="https://yoursite.com/" />`. React 19 uses `href` as the deduplication key — two different canonical URLs = two tags in DOM simultaneously. Google read the first one (homepage URL) and ignored the JS-updated one. Every page told Google it was a duplicate of the homepage. 98 pages sat in "Discovered — not indexed."

**The rule:**
```javascript
// WRONG — falls back to homepage canonical
canonical = canonical || 'https://yourdomain.com/'

// CORRECT — always derive from current route
canonical = canonical || `https://yourdomain.com${router.pathname}`
```

- **NEVER put a hardcoded canonical in `index.html`** or any static template file
- The per-page component must be the SOLE source of canonical truth
- Every page's canonical must point to itself — exactly the URL that serves that page

**Verify canonicals are unique per page:**
```bash
curl -s https://yourdomain.com/ | grep -i "canonical"
curl -s https://yourdomain.com/services/drywall-repair | grep -i "canonical"
# These MUST return different URLs
```

---

### 4.2 All redirects must be server-side — not client-side JavaScript

**The mistake:** 31 retired blog URLs redirected only via client-side React `<Redirect>` components. GPTBot, PerplexityBot, and ClaudeBot (all explicitly allowed in robots.txt) received generic fallback HTML instead of clean 301 redirect signals because they don't execute JavaScript.

**The rule:** Every redirect must be a server-side HTTP 301 in your rewrite rules (`vercel.json`, `netlify.toml`, `_redirects`, or Express middleware). Never rely on client-side JS redirects for search crawlers.

---

### 4.3 No redirect chains — ever

**The mistake:** A seasonal-tips URL was found chaining through an intermediate post instead of pointing directly to the final destination.

**The rule:**
- Every redirect goes directly: old URL → final destination in ONE hop. Never A → B → C
- If URL B (the current destination) gets retired, repoint URL A directly to URL C
- Maintain a `redirects.md` log in the repo — every redirect, when added, why added
- Audit for chains every time you add or change a redirect

---

### 4.4 Soft 404s must never return HTTP 200

**The mistake:** `/home/` returned HTTP 200 with only 387 bytes of content. Google flagged it as a soft 404.

**The rule:** Any URL that is not a real page must either:
- 301 redirect to the correct URL, OR
- Return a real HTTP 404

Never return 200 with thin or empty content.

---

### 4.5 Every internal link must use the canonical URL format

**The mistake:** 71 internal links pointed to old redirect paths (`/rates.html`, `/service-areas.html`) instead of final destination URLs. Every page load burned an extra redirect hop.

**The rule:**
- Every internal link points to the final canonical URL — never to a redirecting URL
- After any URL change, audit every `href` in nav, footer, cards, CTAs, and body copy
- Use a single shared nav/footer component so fixes propagate everywhere

---

## CHAPTER 5: SCHEMA MARKUP

---

### 5.1 Never inject the same schema type from two different places

**The mistake:** `FAQPage` schema was injected in both the shared layout component AND individual page components — two identical blocks per page. Google flagged "Duplicate field FAQPage" across the site.

**The rule:** Before adding any schema block, search the entire codebase:
```bash
grep -rn "FAQPage\|LocalBusiness\|VideoObject\|BreadcrumbList\|AggregateRating" src/ --include="*.tsx" --include="*.ts"
```
Each schema type must appear in exactly ONE place per page.

---

### 5.2 Schema must be in the static HTML — not JS-injected

**The rule:** All schema must be present in the static HTML on first load. Not injected by `useEffect()`, not added after hydration, not rendered only after data loads.

- **Next.js App Router:** Put schema in `<script type="application/ld+json">` in server components
- **Vite SPA:** Schema must be in prerendered HTML — not injected by React after hydration

---

### 5.3 Schema content must exactly mirror visible page content

**The mistake:** FAQPage schema was added to `/faq` while the page was prerendering a loading skeleton. The schema claimed FAQs existed; the raw HTML shown to crawlers had none of that content.

**The rule:** Never add schema-only content that is not shown to visitors. Schema must represent what a user actually sees on the page. Mismatches can trigger manual actions from Google.

---

### 5.4 What schema to add on which pages

| Page type | Schema required | Schema to NEVER add |
|-----------|----------------|---------------------|
| Homepage | `LocalBusiness` + `WebSite` + `Organization` | `AggregateRating` unless real reviews visible on page |
| Service pages | `Service` + `BreadcrumbList` (+ `Offer` if price available) | `FAQPage` — deprecated May 2026 |
| Blog posts | `Article` + `BreadcrumbList` | `FAQPage` — deprecated May 2026 |
| Location/city pages | `LocalBusiness` (location-specific) + `BreadcrumbList` | `AggregateRating` unless real reviews visible |
| Pages with video | `VideoObject` (required for ANY `<video>` element) | — |
| FAQ sections | Nothing — FAQPage deprecated May 2026 | `FAQPage` |

---

### 5.5 AggregateRating — the rule that causes manual penalties

**The mistake:** City pages published `AggregateRating` claiming "4.9/5 from 5,430 ratings." The actual verified GBP review count was 12. The 5,430 figure was invented by an AI agent despite explicit instructions not to invent numbers. Schema was removed entirely.

**The rule:** NEVER add `AggregateRating` schema unless:
1. Real review records exist in the codebase — actual individual reviews with dates and authors
2. Those reviews are visibly rendered on the page itself
3. The count and rating match what is visible to the user

"We have 4.8 stars on Google" displayed as a badge does NOT count. This is a Google manual action risk.

---

### 5.6 FAQPage schema is deprecated — do not use it

**The rule:** Do not add `@type: FAQPage` schema. Google deprecated FAQ rich results in May 2026. It generates zero benefit. Remove it from any existing sites.

---

### 5.7 VideoObject schema for any video element

**The mistake:** A background video (`garage-hero.webm`) on the homepage had no VideoObject schema. Google detected the video but flagged it. Zero video impressions for 22+ days.

**The rule:** Any `<video>` element on any page requires:
```json
{
  "@type": "VideoObject",
  "name": "Your video title",
  "description": "What the video shows",
  "thumbnailUrl": "https://yourdomain.com/thumbnail.jpg",
  "uploadDate": "2026-01-01",
  "duration": "PT30S",
  "contentUrl": "https://yourdomain.com/video.mp4"
}
```

---

### 5.8 LocalBusiness schema must use one consistent address — the real one

**The mistake:** BBB and Yelp showed an Austin, TX address while the site said Carrollton, TX. Root cause: the FMCSA SAFER database (which third-party directories pull from automatically) still showed the old Austin address.

**The rule:** The address in LocalBusiness schema must exactly match: GBP listing + website footer + FMCSA registration (for licensed carriers) + every directory. All must agree character-for-character.

**For licensed carriers (moving companies, freight):** Fix the FMCSA MCS-150 record FIRST via the FMCSA portal. Directories pull from it automatically — fixing the directory listings without fixing FMCSA is wasted effort.

---

### 5.9 Connect entity schemas with @id

```json
{ "@type": "Organization", "@id": "https://yoursite.com/#organization" }
```
This lets Google link your Organization entity across pages, building entity trust faster for new domains.

---

### 5.10 Validate every schema type before publishing

**The rule:** After implementing any structured data, run it through Google's Rich Results Test before the page goes live:
`https://search.google.com/test/rich-results`

Do not trust that the output is valid just because the code ran without errors.

---

## CHAPTER 6: META TAGS — EVERY PAGE, EVERY TIME

---

### 6.1 The complete required meta tag set

```html
<!-- Required on every single page -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><!-- Primary keyword FIRST, under 60 characters, unique per page --></title>
<meta name="description" content="<!-- Under 155 chars, unique per page, CTA word included -->">
<link rel="canonical" href="<!-- Self-referencing exact URL of this page -->">

<!-- Google Discover eligibility — zero downside, add from day one -->
<meta name="robots" content="index, follow, max-image-preview:large">

<!-- Open Graph — controls link previews on social and messaging apps -->
<meta property="og:title" content="<!-- Match title tag -->">
<meta property="og:description" content="<!-- Match meta description -->">
<meta property="og:url" content="<!-- Must exactly match canonical URL -->">
<meta property="og:image" content="<!-- At least 1200x630px, under 300 KiB -->">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Your Business Name">

<!-- Performance — preload the LCP image -->
<link rel="preload" as="image" href="/images/hero.webp" fetchpriority="high">
<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

---

### 6.2 Exactly one of each meta tag per page — no duplicates

**The mistake:** `<meta name="robots">` appeared twice on every page — once in `index.html` and once in the React component.

```bash
grep -c 'name="robots"' dist/public/index.html         # must be exactly 1
grep -c 'rel="canonical"' dist/public/index.html       # must be exactly 1
grep -c '<title>' dist/public/index.html               # must be exactly 1
grep -c 'name="description"' dist/public/index.html    # must be exactly 1
grep -c 'property="og:title"' dist/public/index.html   # must be exactly 1
```

---

### 6.3 Title and meta description rules

- Title must contain the primary keyword in the **first 3 words**
  - ❌ `YourBrand — Best Drywall Repair in Dallas`
  - ✅ `Drywall Repair Dallas TX | CraftsmanOnDemand`
- Meta description under 155 characters — write most important info first
- Always include a CTA word: Compare, Get, Find, Book, See, Request
- **No two pages share the same title or meta description — ever**
- 404 page must have: `<meta name="robots" content="noindex, nofollow">`

---

### 6.4 H1 must be search-aligned — not a marketing slogan

**The mistake:** Several pages had optimized title tags but generic slogan H1s. The title/meta layer got SEO attention; the on-page heading layer did not.

**The rule:** The H1 on every page must match the search intent of that page — not a brand tagline:

```html
<!-- WRONG — slogan as H1 -->
<h1>A Texas Family Tradition. Your Move, Our Promise.</h1>

<!-- CORRECT — search-aligned H1 -->
<h1>Carrollton TX Movers | Licensed, Bonded & Insured</h1>
```

Title tag and H1 must reinforce the same keyword. If your title is optimized but your H1 is a slogan, you're wasting half your on-page relevance signal.

---

## CHAPTER 7: ROBOTS.TXT & SITEMAP

---

### 7.1 The proven robots.txt template for every new site

```
User-agent: *
Allow: /

# Block utility/admin URLs — add these from day one, not reactively
Disallow: /admin
Disallow: /admin/
Disallow: /api/
Disallow: /sign-in
Disallow: /sign-up
Disallow: /thank-you
Disallow: /unpublished
Disallow: /openapi.json
Disallow: /worker
Disallow: /*?*

# Allow AI search crawlers — these feed ChatGPT, Perplexity, Claude
User-agent: GPTBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-Web
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: anthropic-ai
Allow: /
User-agent: cohere-ai
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

**Critical:** `Disallow: /*?*` blocks all query parameter URLs (prevents duplicate content from filtered/sorted pages). Add utility URL blocks from day one — not after GSC flags them.

---

### 7.2 Sitemap rules

**The mistakes:**
- Sitemap included URLs that no longer existed — crawl cycles for dead content
- New page types added to site but not wired into sitemap for weeks
- Sitemap slugs didn't match actual app routes — 404s when Google fetched them
- Legal pages appearing twice each

**The rules:**
- Sitemap must only include URLs returning 200 — no redirects, no 404s, no paginated archives
- Auto-generate from actual live routes — never manually maintain
- Wire every new page type into sitemap immediately — same day you build it
- Cross-check every slug against what the router actually serves
- Include `<lastmod>` dates on content pages
- No duplicate URLs
- Submit to Google Search Console on launch day

```bash
# Verify sitemap
curl -I https://yourdomain.com/sitemap.xml | grep "200"
grep "http://" dist/public/sitemap.xml | wc -l    # must be 0 — all must be https
```

---

## CHAPTER 8: CONTENT RULES

---

### 8.1 H1 alignment — already covered in Chapter 6.4

---

### 8.2 Never create two pages on the same topic — keyword cannibalization

**The mistake:** Four separate duplicate-topic clusters were found (piano/safe moving, AI cost-estimation, seasonal tips, Frisco storage). New posts were commissioned without checking that dedicated posts already existed — creating 4-way keyword overlap on the same topic.

**The rule:** Before writing ANY new content:
1. Search the existing site for overlapping posts
2. If a post on this topic already exists → improve that post, never create a second one
3. Maintain a content map: URL | Target Keyword | Publish Date | Word Count
4. Cross-reference the content map before every new post

---

### 8.3 City/location pages must have 250+ words of genuinely unique prose

**The mistake:** 31 of 55 city pages were flagged as thin/templated. These pages collectively caused the most "Discovered — never indexed" entries in GSC.

**The rule:** Every city/location page needs:
- A unique intro paragraph (2-3 sentences specific to that city — real local context, not "We serve [City]!")
- Local tips or facts specific to that market (neighborhood names with operational context, local landmarks)
- Real cost ranges or relevant local data
- Internal links to nearby cities and relevant service categories
- Minimum 250 words of unique prose

**A content writer who actually knows the area must write this — not an AI filling a template.**

---

### 8.4 Never publish two pages that are more than 80% the same

**The mistake:** Dallas and Houston location pages had the same template with only the city name swapped. Google suppressed all location pages from rankings.

**The rule:** If two pages share more than 80% of their text, they are doorway pages. Google will suppress them. If you don't have real local data for a city yet, don't build that city's page yet. Wait until you have real craftsmen, real completed jobs, or real local pricing data to differentiate the page.

---

### 8.5 Never publish placeholder text

**The mistake:** `[NEED: 1-2 sentences of owner-provided detail]` was published live in a blog post, visible to visitors and Googlebot. The AI followed the instruction to leave a placeholder rather than invent content — but no publish gate existed to catch it.

**The rule:** Establish a review gate before every publish step. Every bracket `[NEED: ...]` or `[OWNER TO CONFIRM: ...]` must be filled before the page goes live. Never publish a page with unfilled placeholder text.

---

### 8.6 Founding year / business age must be accurate and consistent

**The mistake:** Homepage simultaneously showed "Since 2013" and "15+ years" — which don't agree on a 2026 calendar. The same inconsistency appeared in LocalBusiness schema.

**The rule:**
1. Confirm founding year with the owner and put it in the SEO audit log
2. Use it consistently across: homepage, About page, LocalBusiness schema, GBP description
3. Never hardcode "X+ years in business" — compute it dynamically:

```javascript
// Dynamic — won't go stale each year
const yearsInBusiness = new Date().getFullYear() - FOUNDING_YEAR;
// Renders as "13+" in 2026, "14+" in 2027, automatically
```

---

### 8.7 Blog content rules

- Minimum 1,000 words of genuinely unique content per post
- Every blog post needs a visible author byline and publish date
- Every blog post needs a featured image at least 1,200px wide (Google Discover requirement)
- Blog posts must link to relevant service pages — content that can't naturally connect to a service is lower priority
- TL;DR-first structure: put the most useful answer in the first paragraph (for GEO/AI engine citation)
- Blog index must only link to posts returning 200 status — remove any card linking to a deleted/redirected post immediately

---

### 8.8 Check for existing content before commissioning anything new

**The mistake:** A new specialty-moving post was commissioned without checking that piano-movers-dallas-tx and moving-a-safe-dallas-tx already existed. Result: a 4-way duplicate cluster, recreating the exact problem that had just been fixed.

**The rule:** Before any content task, search the site for posts on the same or overlapping topic. This takes 60 seconds and prevents hours of cleanup. If overlap exists, expand the existing post — never create a second one.

---

## CHAPTER 9: LOCAL SEO

---

### 9.1 NAP must be identical across ALL sources — character for character

**The mistake:** "Suite 120B" and "#120B" are the same place but different strings — this creates NAP mismatch signals.

**The rule:** Business Name, Address, Phone must be character-for-character identical across:
- Website footer
- LocalBusiness schema
- GBP listing
- FMCSA/DOT registration (for licensed carriers)
- BBB, Yelp, Angi, Apple Maps, Bing Places
- Every other directory

Confirm the exact canonical NAP format with the owner at project start and put it in the SEO audit log.

---

### 9.2 GBP hours must match website hours exactly

**The mistake:** GBP showed Mon-Sat 7AM-9PM / Sunday closed. Website showed Mon-Sun 7am-8pm. Two separate discrepancies — closing time AND Sunday availability. Unresolved pending owner confirmation of actual hours.

**The rule:** Confirm real operating hours with the owner at project start. Populate both GBP and website simultaneously from the same confirmed source.

---

### 9.3 For licensed carriers: FMCSA/DOT address is the master record

**The mistake:** BBB and Yelp showed an old Austin address. Neither had been edited independently — both likely pulled automatically from the FMCSA SAFER record which still showed Austin.

**The rule:** For moving companies, freight carriers, or any business with federal licensing:
1. Fix the FMCSA MCS-150 record first via the FMCSA portal
2. Then clean up individual directory listings downstream
3. Fixing directories without fixing FMCSA is wasted effort — they'll revert

---

### 9.4 Review velocity is a local SEO factor — build the request workflow at launch

**The mistake:** One World Van Lines showed 12 Google reviews despite 13+ years of operation. No post-service review-request process existed. A site with 200 reviews at 4.8 stars will outrank a technically perfect site with 12 reviews almost every time in the local pack.

**The rule:** Build the post-service review request workflow BEFORE launch, not after:
- Text or WhatsApp message sent within 24 hours of job completion
- Direct link to the GBP review form
- Simple one-tap flow — the fewer steps, the higher the completion rate

This is the highest-ROI single change available for local service businesses — higher than any further technical SEO work.

---

## CHAPTER 10: PERFORMANCE & CORE WEB VITALS

---

### 10.1 The biggest speed killers — ranked by impact

**The mistake on Purple Heart Limo:** 66/100 PageSpeed score, 7.2s LCP. Causes: oversized logos (250-268 KiB for images displayed at 40-100px), no `fetchpriority="high"` on hero image, render-blocking CSS/JS.

**Hero image (LCP element):**
```html
<!-- WRONG -->
<img src="hero.jpg" loading="lazy">

<!-- CORRECT -->
<img src="hero.webp" loading="eager" fetchpriority="high" width="1440" height="600" alt="...">
```
Add to `<head>`:
```html
<link rel="preload" as="image" href="/images/hero.webp" fetchpriority="high">
```
Target hero image size: under 40 KiB.

**Logo images:** WebP, sized at 2x display size max. A logo at 150px wide → max 300px file. Under 20 KiB.

**All images:** WebP, explicit `width` + `height` on every `<img>` tag (prevents layout shift), `loading="lazy"` below the fold.

**CSS:**
```html
<link rel="preload" href="/css/global.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="/css/global.css"></noscript>
```

**Fonts:**
```css
@font-face { font-display: swap; }
```
```html
<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

**JavaScript:** GTM and all non-critical scripts must use `defer` or load after `window.load`. Never block render.

**DOM size:** Keep under 1,000 elements. Never render 60+ cards at once.

**Animations:** Only CSS `transform` and `opacity`. Never animate `background-position`, `box-shadow`, or `border-color` — these cause reflow/repaint and tank scores.

---

## CHAPTER 11: ANALYTICS & TRACKING

---

### 11.1 GTM setup — the right way

**The mistake:** GTM code was in project files but not rendering in the actual live HTML output. Zero analytics data collected for weeks.

**GTM Snippet 1 — in `<head>` of global layout template:**
```html
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
```

**GTM Snippet 2 — immediately after `<body>` tag in same global layout:**
```html
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```

**After every deploy:** Verify via GTM Preview mode before calling it done.

**Store GTM and GA4 IDs in environment variables — never hardcode them.**

---

### 11.2 Conversion events to configure on day one

- Phone call clicks → GA4 event: `phone_call_click`
- WhatsApp clicks → GA4 event: `whatsapp_click`
- Quote/lead form submissions → GA4 event: `quote_request_submit`
- Booking form submissions → GA4 event: `booking_form_submit`

Mark all as GA4 Conversions under Admin → Events → Mark as conversion.

---

## CHAPTER 12: GEO · AIO · AI ANSWER ENGINE OPTIMIZATION

---

### 12.1 What GEO means and why it matters

GEO = Generative Engine Optimization. These are strategies to get your content cited by ChatGPT, Perplexity, Google AI Overviews, and Claude when users ask questions. AI answer engines are sending real traffic to well-structured sites. This is separate from classic SEO and complements it.

---

### 12.2 How AI engines decide what to cite

AI engines prefer content that:
- Answers a specific, verifiable question directly in the first paragraph
- Uses specific verifiable numbers ("412 completed jobs" not "hundreds of customers")
- Has clear source attribution and business entity signals
- Is structured with headers, lists, and clear hierarchy
- Has Schema.org markup the engine can parse as machine-readable data
- Has consistent NAP citations across the web

They demote content that:
- Makes unverifiable claims ("best in the city", "trusted by thousands")
- Has no clear author or publication date
- Is thin (under 300 words of real prose)
- Looks like a template with city names swapped

---

### 12.3 Content structure for GEO — TL;DR first

Every blog post and service page:
1. **TL;DR paragraph** — the most useful answer in 2-3 sentences, at the top
2. **Full explanation** — expand on the TL;DR
3. **Specific local facts** — real data specific to your market
4. **Q&A section** — common questions answered directly (even without FAQPage schema, the structure helps AI extraction)
5. **CTA** — link to the relevant service or lead form

---

### 12.4 Google's scaled content abuse policy — the city page trap

Google's March 2026 core update targeted location pages generated from templates. Sites with near-identical pages (differing only in city name) saw 30-60% traffic loss.

**The rule for CraftsmanOnDemand specifically:**
Do NOT build `/dfw/dallas`, `/dfw/plano`, `/dfw/frisco` until there is genuinely different content for each. Real local differentiation means: actual craftsmen serving that area, real completed job counts, real pricing data for that zip code, real review excerpts from that city. One honest DFW hub page with real data beats 20 templated city pages.

---

### 12.5 llms.txt — the new robots.txt for AI engines

Add `/llms.txt` at the root of every site:
```
# [Business Name]
> [One sentence description of what the business does]

## About
[2-3 paragraph description of the business, services, and service area]

## Services
- [Service 1]
- [Service 2]

## Service Area
[Geographic area served]

## Contact
[email]
```

---

### 12.6 Citation building for GEO credibility

Build these within 30 days of launch — AI engines need third-party corroboration:
1. Google Business Profile (launch day — most important)
2. Yelp
3. BBB
4. Angi/HomeAdvisor
5. Apple Maps (via Apple Business Connect)
6. Bing Places
7. Nextdoor Business
8. Yellow Pages

All citations must use identical NAP. One variation in business name splits the entity signal.

---

## CHAPTER 13: ACCESSIBILITY

---

### 13.1 Accessibility rules that affect rankings

**Confirmed issues on Purple Heart Limo:**

```css
/* Contrast — minimum 4.5:1 ratio on all body text */
/* On dark backgrounds, minimum: */
color: rgba(255, 255, 255, 0.87); /* NOT rgba(255,255,255,0.45) */

/* Tap targets on mobile — minimum 44x44px */
nav a, .cta-button, footer a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
}
```

**Page structure:**
- Every page needs a `<main>` element
- One H1 per page — never zero, never two
- Heading order sequential: H1 → H2 → H3 — never skip a level
- Logo `alt=""` if logo image appears next to visible text of the same name

---

## CHAPTER 14: SECURITY HEADERS

---

### 14.1 Security headers for Vercel (`vercel.json`)

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains; preload" },
        { "key": "Permissions-Policy", "value": "geolocation=(), microphone=(), camera=()" }
      ]
    }
  ]
}
```

---

# PART 3 — BEFORE YOU LAUNCH

---

## CHAPTER 15: THE COMPLETE PRE-LAUNCH VERIFICATION CHECKLIST

**Run every item before going live. No exceptions. These catch the issues that take weeks to find after launch.**

---

### SECTION A — Rendering
```bash
# Every page must return full HTML to Googlebot — not just a <title> tag
curl -A "Googlebot" https://yourdomain.com/ | grep -c "<h1"
# Must return 1 or more

curl -A "Googlebot" https://yourdomain.com/your-top-service-page | grep -c "<h1"
# Must return 1 or more

# Phone number visible without JavaScript
curl https://yourdomain.com/ | grep -i "tel:\|phone\|call"
# Must return the phone number in raw HTML

# Loading skeleton check — content must be in static HTML
grep -i 'your page title text' dist/public/your-page/index.html
# Must return real content — not a skeleton component
```

### SECTION B — DNS and redirects
```bash
curl -sI http://yourdomain.com/ | grep -i "location\|301"          # Must 301 to https
curl -sI http://www.yourdomain.com/ | grep -i "location\|301"      # Must 301 to https
curl -sI https://www.yourdomain.com/ | grep -i "location\|301"     # Must 301 or 200
curl -sI https://yourdomain.com/ | grep -i "200"                   # Must 200

# Soft 404 check
curl -I https://yourdomain.com/home/ | grep "HTTP"
# Must be 301 or 404 — NEVER 200
```

### SECTION C — Canonical tags (must be unique per page)
```bash
curl -s https://yourdomain.com/ | grep -i "canonical"
curl -s https://yourdomain.com/services/drywall-repair | grep -i "canonical"
curl -s https://yourdomain.com/blog/your-post | grep -i "canonical"
# Every result MUST be a different URL
```

### SECTION D — Meta tag count (each must be exactly 1)
```bash
grep -c 'name="robots"' dist/public/index.html          # must be 1
grep -c 'rel="canonical"' dist/public/index.html        # must be 1
grep -c '<title>' dist/public/index.html                # must be 1
grep -c 'name="description"' dist/public/index.html     # must be 1
grep -c 'property="og:title"' dist/public/index.html    # must be 1
grep -c 'property="og:url"' dist/public/index.html      # must be 1

# robots value must include max-image-preview:large
grep 'name="robots"' dist/public/index.html
# Must contain: index, follow, max-image-preview:large

# 404 page must have noindex
grep 'name="robots"' dist/public/404.html
# Must contain: noindex, nofollow
```

### SECTION E — Schema
```bash
# Schema must be in static HTML
curl -s https://yourdomain.com/ | grep -i "application/ld+json"
# Must return schema blocks

# No duplicate schema types
grep -c "LocalBusiness" dist/public/index.html        # must be 1
grep -c "VideoObject" dist/public/index.html          # must be 1 (if video present)
grep -c "BreadcrumbList" dist/public/services/drywall-repair/index.html  # must be 1

# No FAQPage schema — deprecated May 2026
grep -rn "FAQPage" src/
# Must return zero results

# No AggregateRating without real review data
grep -rn "AggregateRating" src/
# Must only exist if real reviews are visible on the page
```

### SECTION F — Sitemap
```bash
curl -I https://yourdomain.com/sitemap.xml | grep "200"

# No HTTP URLs in sitemap
grep "http://" dist/public/sitemap.xml | wc -l
# Must be 0

# Spot-check 5 sitemap URLs return 200
curl -I https://yourdomain.com/services/drywall-repair | grep "200"
```

### SECTION G — robots.txt
```bash
curl -s https://yourdomain.com/robots.txt
# Must show Allow: / for GPTBot, ClaudeBot, PerplexityBot
# Must show Disallow: /*?*
# Must show Sitemap: line
```

### SECTION H — Content quality
- [ ] Every page has a unique title tag — no two pages share the same title
- [ ] Every page has a unique meta description
- [ ] H1 is search-aligned — not a slogan or marketing headline
- [ ] Every location/service page has 250+ words of unique prose
- [ ] No two pages target the same primary keyword (content map checked)
- [ ] No internal links pointing to redirect paths — all point to final canonical URLs
- [ ] No unfilled placeholder text `[NEED: ...]` anywhere on any live page
- [ ] Founding year confirmed with owner — consistent across homepage, About, schema, GBP
- [ ] Business age computes dynamically (not hardcoded)

### SECTION I — Local SEO
- [ ] NAP confirmed with owner — identical in footer, schema, and GBP
- [ ] GBP hours confirmed with owner — identical on website and GBP listing
- [ ] For licensed carriers: FMCSA address matches website address
- [ ] Post-service review request workflow designed and tested

### SECTION J — Performance
- [ ] PageSpeed Insights score above 80 on mobile AND desktop
- [ ] Hero image has `fetchpriority="high"` and no `loading="lazy"`
- [ ] Hero image is WebP, under 40 KiB
- [ ] Logo is WebP or transparent PNG, under 20 KiB
- [ ] All images have explicit `width` and `height` attributes
- [ ] No render-blocking CSS or JavaScript
- [ ] DOM size under 1,000 elements

### SECTION K — Analytics
- [ ] GTM firing confirmed via GTM Preview mode
- [ ] GA4 events firing for phone clicks, form submissions
- [ ] All conversion events marked in GA4 Admin
- [ ] GTM and GA4 IDs in environment variables — not hardcoded

### SECTION L — Schema validation
- [ ] Every schema type validated at https://search.google.com/test/rich-results
- [ ] No AggregateRating without real visible review data on page
- [ ] No FAQPage schema anywhere
- [ ] VideoObject present for any video element

### SECTION M — Accessibility
- [ ] All body text passes 4.5:1 contrast ratio
- [ ] All tap targets minimum 44x44px on mobile
- [ ] `<main>` element present on every page
- [ ] One H1 per page, heading hierarchy sequential (H1 → H2 → H3)

### SECTION N — SEO audit log
- [ ] `docs/seo-audit-log.md` exists and is populated
- [ ] All standing decisions documented
- [ ] No placeholder `[OWNER TO CONFIRM: ...]` items unresolved

### SECTION O — Launch day actions
- [ ] GSC property created and domain verified
- [ ] Sitemap submitted to GSC
- [ ] Site verified in Bing Webmaster Tools
- [ ] Indexing requested for top 10 pages via GSC URL Inspection
- [ ] Google Business Profile claimed, verified, and fully completed
- [ ] Yelp listing created with matching NAP
- [ ] BBB listing created with matching NAP

---

# PART 4 — AFTER LAUNCH (First 30 Days)

---

## CHAPTER 16: POST-LAUNCH MONITORING

### 16.1 Week 1 — immediate actions

1. Submit sitemap in GSC on day one
2. Request indexing for top 10 priority pages
3. Verify GTM is tracking — place a test form submission, confirm it shows in GA4
4. Test all redirects manually
5. Check all domain variants with the curl suite

### 16.2 Weekly — GSC Coverage report

Look for:
- **"Discovered — not indexed"** — if frozen more than 14 days: canonical, thin content, or crawl budget issue
- **"Crawled — currently not indexed"** — usually thin content or duplicate content
- **"Blocked by robots.txt"** — verify you haven't accidentally blocked real pages
- **"Excluded by noindex tag"** — verify these are pages you actually want excluded

**Never trust "Published" or "Deployed" without a live check:**
```bash
# After every deploy — verify the change actually went live:
curl -s https://yourdomain.com/ | grep "text you just changed"
```

### 16.3 Domain age reality check

**The lesson from Titanium Garage Door:** All technical issues were correctly fixed. Despite this, 174 pages remained in "Discovered — not indexed" for months because Google hadn't allocated crawl budget to a brand-new domain.

New domain crawl trust ramp: 3-6 months regardless of technical quality.

Focus first 90 days on:
1. Getting homepage and 5 core pages indexed
2. Building GBP and citations to signal entity legitimacy
3. Publishing content depth to show topical authority
4. Building the review request workflow

---

# PART 5 — QUICK REFERENCE

---

## QUICK CARD 1: The 5 checks to run after every single deploy

```bash
# 1. Is the new content actually live?
curl -s https://yourdomain.com/ | grep "text you just added"

# 2. Are canonicals still correct?
curl -s https://yourdomain.com/ | grep "canonical"
curl -s https://yourdomain.com/key-page | grep "canonical"
# Must return DIFFERENT URLs

# 3. Is the sitemap still working?
curl -I https://yourdomain.com/sitemap.xml | grep "200"

# 4. Is the robots.txt still correct?
curl -s https://yourdomain.com/robots.txt | grep "Disallow"

# 5. Is schema still in the static HTML?
curl -s https://yourdomain.com/ | grep "application/ld+json"
```

---

## QUICK CARD 2: Symptom → root cause

| Symptom you see | What it actually is |
|----------------|---------------------|
| Pages not being indexed | Canonical tag bug, thin content, or new domain crawl ramp |
| Site not updating after deploy | Wrong git remote, silent build failure, or CDN cache |
| Google sees wrong content on all pages | Catch-all rewrite rule overriding prerendered files |
| All pages look like duplicates to Google | Hardcoded canonical in index.html |
| Analytics showing zero data | GTM not in the global layout template |
| Video not appearing in search | Missing VideoObject schema |
| Location pages not ranking | Doorway page pattern (near-identical content across cities) |
| Old address showing in directories | FMCSA master record not updated (for licensed carriers) |
| "Duplicate field" in GSC schema errors | Same schema type injected from two separate components |
| GBP local pack not showing | Review count too low — build review request workflow |

---

## QUICK CARD 3: What to do vs what NOT to do

| ✅ DO | ❌ DON'T |
|-------|---------|
| SSR / SSG / prerendered pages | Pure client-side SPA |
| Server-side 301 redirects | Client-side JS redirects |
| Self-referencing canonical per page | Hardcoded canonical in index.html |
| One schema type from one place | Same schema type from layout AND page component |
| noindex + follow on paginated pages | noindex + nofollow on paginated pages |
| Unique prose per city page | Template with only city name swapped |
| Verify live after every deploy | Trust "Build Succeeded" messages |
| Read SEO audit log before every session | Start fresh without context |
| Placeholder text `[OWNER TO CONFIRM]` | Invented numbers and statistics |
| Dynamic business age calculation | Hardcoded "15+ years in business" |
| FMCSA master record first for licensed biz | Fix directories before fixing FMCSA |
| Review request within 24hr of job completion | Wait for reviews to come in organically |

---

*This document was compiled from 6 live production websites and 30 verified production rules — 2025/2026.*
*Sites: CraftsmanOnDemand.com · Titanium Garage Door · Purple Heart Limo · NW Towing · Moving.art · One World Van Lines.*
*Every item caused a confirmed real problem that cost time and money to fix.*
*Update this document every time a new issue is discovered and resolved on any future website.*

*Version 2.0 — July 2026*
