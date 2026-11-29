# SpaceCapture SEO Implementation Plan — V2

> Consolidated plan covering the indexing crisis fix first, followed by the 10 marketing-skill optimization tracks.
> Goal: get the 94–97 non-indexed pages indexed, then layer on schema, architecture, copy, content, and AI-search optimizations.

---

## Current Status

| Phase | Status | Notes |
|---|---|---|
| Phase A — Indexing Fix | **Completed** | All P0 technical fixes deployed, build passing, sitemap at 270 URLs. |
| Phase B — Technical SEO | **Completed** | BreadcrumbList dedup, Article schema (25 blog posts), Product/Offer schema (pricing), Service schema (7 service pages), custom 404, Compare + Resources nav links, 3 orphan pages fixed, 3 canonical issues fixed. |
| Phase C — Content & Copy | **Completed** | Brand standardized, homepage H1 rewritten, 13 h1→h2 fixes, fluff removed (21 instances), grammar/style fixed, pain-first restructuring (3 product pages), glossary expanded (63→100 terms), 5 use-case pages created. |
| Phase D — Competitive & Measurement | **Completed** | 2 comparison pages created (Procore, Fieldwire), duplicate gtag.js removed, GraphQL endpoint fixed, web-vitals installed, conversion events added, robots.txt updated for AI bots, /llms.txt and /pricing.md created, E-E-A-T signals added. |
| Phase E — Validation & Monitoring | In progress | GSC re-indexing requests required (see A.7). |
| Phase G — Content Depth & Architecture | **In progress** | Added 2026-11-28 from a 48-page audit against the AnyLogic benchmark. Waves 1, 3, 4 and 5 have additive content; latest production type-check/build passes. Existing page sections, URLs, case-study content and rating elements are preserved per the add-only instruction. Remaining: metadata re-audit, FAQ/schema parity, full navigation regroup and Search Console follow-up. Details in `SPACECAPTURE_CONTENT_PLAN.md`. |

---

## Part 0: Executive Summary & Sequence

1. **Phase A — Indexing Fix** (P0): technical errors, consolidation, crawl budget, re-indexing.
2. **Phase B — Technical SEO** (P0/P1): schema, site architecture, canonical/URL hygiene.
3. **Phase C — Content & Copy** (P1/P2): copywriting, copy-editing, content strategy, programmatic SEO.
4. **Phase D — Competitive & Measurement** (P2): competitor comparison pages, analytics, AI SEO.
5. **Phase E — Validation & Monitoring** (ongoing): GSC, GA4, AI-visibility tracking.
6. **Phase G — Content Depth & Architecture** (P1): thin pages, overlapping intents, titles/headings/meta, navigation, copy templates.

---

# Phase A — Indexing Crisis Fix

## A.1 Current state (from GSC Coverage Drilldown 2026-07-15)

| Issue | Count | Example URLs |
|---|---|---|
| Not found (404) | 6 | `/locations`, `/knowledge-base`, `/alternatives`, `/who-we-serve`, `/compare`, `/ai-detection-api` |
| Crawled – currently not indexed | 32 | `/house-inspection-reports`, `/customers`, `/field-data-capture`, `/blog/ai-insurance-claims`, `/locations/field-inspection-software-michigan`, `/alternatives/autodesk-bim-360` |
| Discovered – currently not indexed | 55 | `/building-inspection-software`, `/construction-software`, `/glossary/*`, `/tools/*`, `/industries/telecom` |
| Alternate page with proper canonical tag | 1 | `/hvac-inspection-software` |

**Total not indexed: 94 pages** (close to the 97 currently reported).

### Root causes
1. **Stale 404s**: `/alternatives`, `/compare`, `/who-we-serve`, `/ai-detection-api` now exist in code but Google last crawled them in June/July and still reports them as 404.
2. **Missing pages**: `/locations` has no landing page; `/knowledge-base` is only a redirect.
3. **Canonical mismatch**: `/industries/telecom` canonical points to `/industries/telecommunication` (does not exist).
4. **Duplicate paths**: `/industries/oil-and-gas` and `/industries/oil-gas` are two pages with overlapping intent.
5. **Crawl budget overload**: ~254 total URLs for a site launched in April 2026 with low authority. Google is rationing crawl budget.

---

## A.2 P0 — Technical fixes

### A.2.1 Fix remaining 404s and canonical errors

| Task | File | Action |
|---|---|---|
| Create `/locations` landing page | `app/locations/page.tsx` | Copy pattern from `/alternatives`, `/compare`, `/who-we-serve`; link to all location pages. |
| Fix `/knowledge-base` | `next.config.ts` or `app/knowledge-base/page.tsx` | Ensure redirect returns 301 (not 404) or create a real page. Remove `/knowledge-base` from sitemap if 301 is kept. |
| Fix telecom canonical | `app/industries/telecom/page.tsx` | Change canonical from `/industries/telecommunication` to `/industries/telecom`. |
| Consolidate oil & gas | `app/industries/` | Pick one canonical (`/industries/oil-and-gas` recommended); 301 redirect `/industries/oil-gas` to it. |
| Request re-indexing | Google Search Console | URL Inspection tool on `/alternatives`, `/compare`, `/who-we-serve`, `/ai-detection-api`, `/locations`, `/industries/telecom`. |

### A.2.2 Validate sitemap and robots

- Verify `https://spacecapture.ai/sitemap.xml` lists every real public page and no 404 URLs.
- Verify `https://spacecapture.ai/robots.txt` exists and points to sitemap.

---

## A.3 P0 — Consolidate to free crawl budget

The 55 "discovered but not crawled" pages indicate Google is rationing crawl budget.

### A.3.1 Reduce low-value location pages

- **Keep indexed**: top 10–15 metros/states (California, Texas, Florida, New York, Dubai, London, Singapore, etc.).
- **Add `noindex`** to the remaining location pages until the site has more authority.
- Once parent `/locations` is indexed and ranking, gradually remove `noindex` from the next tier.

### A.3.2 Consolidate overlapping product pages

| Primary page | Pages to merge or differentiate |
|---|---|
| `/construction-software` | `/construction-management-software`, `/construction-inspection-software` |
| `/field-inspection-software` | `/site-inspection-software`, `/building-inspection-software` (if content overlaps) |
| `/home-inspection-software` | `/property-inspection-software` (review overlap) |

For pages kept separate, make them meaningfully distinct: unique H1, unique value prop, unique FAQ, unique comparison table.

---

## A.4 P1 — Internal linking fixes

For the 32 "crawled but not indexed" pages, improve discoverability and uniqueness.

### A.4.1 Global navigation additions

Add links in footer and/or main nav to:
- `/customers`
- `/house-inspection-reports`
- `/field-data-capture`
- `/trust/hallucination-free`
- `/resources/iso-9001-guide`

### A.4.2 Add an HTML sitemap

Create `/sitemap` (or `/all-pages`) linking to the 50 most important pages.

### A.4.3 Add related-page modules

- Product pages → link to 3 related product pages + 2 glossary terms.
- Glossary terms → link to 3 related glossary terms + 2 product pages.
- Blog posts → link to 3 related posts + 1 product page.

### A.4.4 Breadcrumbs

Ensure every product, location, industry, and blog post has `BreadcrumbList` JSON-LD and visible breadcrumb navigation.

---

## A.5 P1 — Content quality fixes for crawled-but-not-indexed pages

For each of the 32 pages, add:

1. Definition block in the first paragraph.
2. 40–60 word self-contained answer blocks.
3. Comparison table or pros/cons section.
4. FAQ section with 5–7 questions + `FAQPage` JSON-LD.
5. One statistic or citation with source.
6. Unique meta title/description.

Priority order:
1. `/house-inspection-reports`
2. `/customers`
3. `/field-data-capture`
4. `/sustainable-construction-software`
5. `/prefab-construction-software`
6. `/construction-cost-software`
7. `/bim-construction-software`
8. `/blog/ai-insurance-claims`
9. `/blog/predictive-maintenance`
10. `/blog/digital-punch-list-workflow`
11. `/blog/geofencing-construction-sites`

---

## A.6 P1 — GSC validation

1. Resubmit `sitemap.xml` after all sitemap changes.
2. Request indexing for every fixed URL.
3. Validate in GSC:
   - "Not found (404)"
   - "Alternate page with proper canonical tag"
   - "Crawled – currently not indexed"
4. Track weekly for 6 weeks:
   - Indexed vs. not indexed count
   - Crawl stats
   - "Discovered – currently not indexed" trend

---

## A.7 URLs to request re-indexing in Google Search Console

Run the URL Inspection tool on each URL below and click **Request indexing** after deployment:

### 404 fixes (now return 200)
- `https://spacecapture.ai/alternatives`
- `https://spacecapture.ai/compare`
- `https://spacecapture.ai/who-we-serve`
- `https://spacecapture.ai/ai-detection-api`
- `https://spacecapture.ai/locations`

### Redirect / canonical fixes
- `https://spacecapture.ai/knowledge-base` (now 301 → `/glossary`)
- `https://spacecapture.ai/industries/oil-gas` (now 301 → `/industries/oil-and-gas`)
- `https://spacecapture.ai/industries/telecom` (canonical fixed)
- `https://spacecapture.ai/hvac-inspection-software` (verify alternate/canonical issue resolved)

### Priority crawled-but-not-indexed pages
- `https://spacecapture.ai/house-inspection-reports`
- `https://spacecapture.ai/customers`
- `https://spacecapture.ai/field-data-capture`
- `https://spacecapture.ai/sustainable-construction-software`
- `https://spacecapture.ai/prefab-construction-software`
- `https://spacecapture.ai/construction-cost-software`
- `https://spacecapture.ai/bim-construction-software`
- `https://spacecapture.ai/blog/ai-insurance-claims`
- `https://spacecapture.ai/blog/predictive-maintenance`
- `https://spacecapture.ai/blog/digital-punch-list-workflow`
- `https://spacecapture.ai/blog/geofencing-construction-sites`

---

# Phase B — Technical SEO (Skills: schema, site-architecture)

## B.1 Schema markup (Skill: schema)

| Task | Action |
|---|---|
| Global JSON-LD | Keep `Organization`, `SoftwareApplication`, `LocalBusiness` in `components/JsonLd.tsx`. |
| FAQPage schema | Add to every product, comparison, and industry page that has FAQs. |
| Article schema | Add to all blog posts and glossary terms with `dateModified` and named author. |
| HowTo schema | Add to comparison posts and step-by-step guides. |
| BreadcrumbList | Add globally. |
| Product/Offer schema | Add to `/pricing` and product pages. |
| Service schema | Add to service pages. |

## B.2 Site architecture (Skill: site-architecture)

| Task | Action |
|---|---|
| Canonical standardization | All pages use self-referencing absolute canonicals. |
| URL consolidation | 301 redirect duplicates (`/home-appraisal-software` → `/property-inspection-software`, etc.). |
| Internal link depth | All important pages within 3 clicks of homepage. |
| Navigation | Add "Resources" and "Compare" to main nav if not present. |
| 404 handling | Custom 404 page with links to top categories. |

---

# Phase C — Content & Copy ✅

## C.1 Copywriting (Skill: copywriting)

| Task | Action | Status |
|---|---|---|
| Homepage H1 | Make it problem-first and keyword-rich. | ✅ "AI Field Inspection Software That Catches Defects Before They Cost You" |
| Hero CTAs | One primary ("Request Demo"), one secondary ("Try Free"). | ✅ Already correct |
| Product pages | Lead with customer pain, then solution, then proof. | ✅ Pain sections added to 3 key product pages |
| Social proof | Add specific metrics, customer logos, case-study quotes. | ⬜ Deferred |

## C.2 Copy-editing (Skill: copy-editing)

| Task | Action | Status |
|---|---|---|
| Remove fluff | Cut vague claims ("best", "revolutionary") and replace with specifics. | ✅ Removed 21 instances of #1, best, ultimate |
| Consistency | Standardize terminology (SpaceCapture vs Space Capture). | ✅ 33 replacements across 8 files |
| Heading hierarchy | Fix h1 → h2 in section components. | ✅ 13 components fixed |
| Grammar/style | Fix passive voice, long sentences, jargon. | ✅ Passive voice fixed in 3 product pages, jargon replaced, sentences split |
| CTAs | Make every page end with one clear action. | ⬜ Deferred |
| Typo fix | qw/qc → qa/qc | ✅ Fixed in ai-defect-detection |

## C.3 Content strategy (Skill: content-strategy)

| Task | Action | Status |
|---|---|---|
| Pillar pages | Build `/ai-defect-detection-construction`, `/field-inspection-software`, `/construction-management-software` as pillars. | ✅ Already exist; glossary cross-links added |
| Glossary expansion | Grow to 100+ terms; cross-link aggressively. | ✅ Expanded from 63 to 100 terms |
| Glossary cross-links | Link FROM product pages TO glossary terms. | ✅ Added to 3 product pages |
| Blog calendar | 2 posts/month targeting bottom-funnel comparison and how-to queries. | ⬜ Deferred |
| Content refresh | Update top 10 posts quarterly with new dates and data. | ⬜ Deferred |

## C.4 Programmatic SEO (Skill: programmatic-seo)

| Task | Action | Status |
|---|---|---|
| Location pages | Template with truly unique content per location; keep only top locations indexed initially. | ✅ Already done in Phase A |
| Alternatives pages | Continue competitor comparisons; ensure each has unique comparison table and FAQs. | ✅ Already exist (10 competitors) |
| Use-case pages | Generate pages for vertical + use-case combinations (e.g., "HVAC inspection software"). | ✅ Created 5 new: electrical, plumbing, roofing, fire-safety, bridge |
| Data feed | Centralize page data in `lib/seo-data.ts` to avoid drift. | ⬜ Deferred |

---

# Phase D — Competitive & Measurement ✅

## D.1 Competitors (Skill: competitors)

| Task | Action | Status |
|---|---|---|
| Comparison pages | Build `/compare/[competitor]` for Raken, PlanRadar, OpenSpace, SafetyCulture, Procore, Fieldwire. | ✅ All 6 exist (4 pre-existing + 2 created) |
| Alternatives pages | Build `/alternatives/[competitor]` for iAuditor, GoCanvas, Smartsheet, Microsoft Project, Autodesk BIM 360, Oracle Primavera. | ✅ All exist (4 static + 6 data-driven) |
| Review mining | Extract pain points from G2/Capterra reviews and address them in copy. | ⬜ Deferred |
| Differentiation table | Standardized feature comparison on every comparison page. | ✅ All comparison pages have feature tables |

## D.2 Analytics (Skill: analytics)

| Task | Action | Status |
|---|---|---|
| Remove duplicate GA/GTM | Route all tracking through GTM only; remove standalone `gtag.js`. | ✅ Removed standalone gtag.js, kept GTM only |
| Install web-vitals | `npm install web-vitals`; send CWV events to GA4. | ✅ Installed, CLS/FCP/LCP/TTFB/INP pushed to dataLayer |
| Conversion events | Fire `demo_requested`, `form_submitted`, `chatbot_opened`, `cta_clicked`. | ✅ All 4 events implemented via `lib/analytics.ts` |
| Fix GraphQL endpoint | Replace placeholder in `utils/sendDemoRequest.ts` with `NEXT_PUBLIC_GRAPHQL_URL`. | ✅ Now uses env variable with fallback |
| UTM preservation | Add helper to capture and store UTM params. | ⬜ Deferred |
| Consent mode | Implement cookie consent for EU/UK/CA traffic. | ⬜ Deferred |

## D.3 AI SEO (Skill: ai-seo)

| Task | Action | Status |
|---|---|---|
| Robots.txt AI bots | Allow GPTBot, PerplexityBot, ClaudeBot, Google-Extended; block CCBot. | ✅ Updated with AI-specific rules |
| `/pricing.md` | Create machine-readable pricing file for AI agents. | ✅ Created at `app/pricing.md/route.ts` |
| `/llms.txt` | Add overview + links to key pages and pricing. | ✅ Created at `app/llms.txt/route.ts` |
| `/okf/` bundle | Generate Open Knowledge Format bundle when ready. | ⬜ Deferred (emerging standard) |
| Extractable content | Add definition blocks, 40–60 word answer blocks, FAQ schema, comparison tables. | ✅ FAQ schema on 10+ pages, comparison tables on all comparison pages |
| E-E-A-T | Named authors, credentials, "last updated" dates on blog and glossary. | ✅ Author changed to "SpaceCapture Engineering Team", last updated dates added |
| Third-party presence | Create/update G2, Capterra, TrustRadius profiles; collect reviews. | ⬜ Deferred (manual process) |

---

# Phase E — Implementation Order & Timeline

| Week | Focus |
|---|---|
| Week 1 | Phase A.1–A.3: technical fixes, 404s, canonicals, consolidation, noindex low-value locations. |
| Week 2 | Phase A.4–A.5: internal linking, content fixes for 32 crawled pages, GSC re-indexing. |
| Week 3 | Phase B: schema + site architecture. |
| Week 4 | Phase C.1–C.2: copywriting + copy-editing. |
| Week 5 | Phase C.3–C.4: content strategy + programmatic SEO. |
| Week 6 | Phase D.1: competitor comparison pages. |
| Week 7 | Phase D.2: analytics implementation. |
| Week 8 | Phase D.3: AI SEO files and optimization. |
| Ongoing | Content refresh, GSC monitoring, AI-visibility monitoring, review collection. |

---

# Phase F — Success Metrics

| Metric | Target |
|---|---|
| Indexed pages | 94 → 0 not indexed within 6–8 weeks of technical fixes. |
| GSC impressions | +50% within 3 months. |
| Clicks from organic search | +30% within 3 months. |
| Core Web Vitals | All green (LCP <2.5s, CLS <0.1, INP <200ms). |
| Conversion events | 100% of demo/chatbot/form interactions tracked. |
| AI citations | Mentioned in ChatGPT/Perplexity for top 10 queries within 6 months. |
| Page depth | 100% of measured pages inside their page-type word range (see G.4). |
| Title hygiene | 0 pages with a doubled brand suffix; 0 titles over 60 characters. |
| Intent ownership | 0 groups of pages competing for the same intent without documented differentiation. |

---

# Phase G — Content Depth & Architecture

> Added 2026-11-28. Source: Playwright audit of 48 of the 287 spacecapture.ai URLs and about 65 pages of the AnyLogic reference site. Method and templates: `CONTENT_STRATEGY_FRAMEWORK.md`. Full findings and word budgets: `SPACECAPTURE_CONTENT_PLAN.md`.
>
> Constraints: no customer proof exists, so no logos, testimonials or invented results. Use worked examples labelled illustrative, sample outputs and verifiable product facts.

## G.1 Audit baseline

| Page type | Measured | Avg words (range) | Target |
|---|---|---|---|
| Homepage | 1 | 1,090 | 1,500 to 2,000 |
| Commercial / keyword pages | 19 | 334 (220 to 521) | 1,000 to 1,200 |
| Industry pages | 3 | 773 (622 to 858) | 1,100 to 1,400 |
| Role pages (`/who-we-serve`) | 1 | 126 | 700 to 1,000 |
| Comparison pages | 3 | 234 (191 to 318) | 1,100 to 1,400 |
| Alternatives pages | 3 | 259 (173 to 378) | 900 to 1,200 |
| Blog posts | 7 | 653 (272 to 874) | 1,300 to 2,000 |
| Glossary terms | 4 | 120 (90 to 166) | 150 to 300 |
| Pricing | 1 | 127 | 500 to 700 |

Samples are small for several types. Treat as indicative and re-measure after each wave.

## G.2 Wave 0 — Fixes that need no new copy (P0)

| # | Task | Scope | Status |
|---|---|---|---|
| G.2.1 | Remove the doubled brand suffix. `app/layout.tsx` already applies `%s \| SpaceCapture`, and 67 page files hardcode `\| SpaceCapture` again. Strip it from the page files. | 67 files | ✅ done 2026-11-28 (40 page files, 42 data entries, glossary template) |
| G.2.2 | Cut titles over 60 characters. Taglines were shortened on page titles; dynamic VDC and career titles received explicit shorter variants. | about 54 pages | ✅ 0 titles over 60 characters in final 287-URL production audit |
| G.2.3 | Add missing H1s. The full read of all 287 pages found 13 pages with no H1 in the served HTML: `/offline-field-inspection-app`, `/visual-form-builder`, `/core-functions`, `/digitize-paper-forms`, `/engagement-flows`, `/hosting`, `/integrations`, `/reports`, `/solar-panel-inspection-ai` (hero was an `h2`, now `h1`), `/request-a-demo` (served only "Loading..."; fallback now has an H1), plus 3 redirect-only URLs. | 10 pages | ✅ done 2026-11-28 |
| G.2.4 | Make `/hvac-inspection-software` and `/industries/hvac` H1s distinct (both are "Master Your Service Workflows"). | 2 pages | ✅ done 2026-11-28 |
| G.2.5 | Put the topic in weak H1s: `/ai-construction-defect-detection`, `/ai-detection`. | 2 pages | ✅ done 2026-11-28 |
| G.2.6 | Metadata. Added unique titles/descriptions to pages that inherited global defaults and added specific descriptions to the 20 shortest pages. Avoid mechanical truncation of long descriptions. | 25 pages | 🟨 partial: final audit has 198/287 descriptions at 120–160 chars, 42 below 120 and 47 above 160; next work is manual review of the remaining descriptions |
| G.2.7 | Rating-schema review. The 4.8/120 values were removed briefly during implementation, then restored because the owner directed add-only changes. Existing rating markup and visible rating copy are retained; verify the source of these values before any future modification. | 9 files + shared CTAs | ⬜ retained per owner instruction |
| G.2.8 | Customer-page copy review. The page was briefly rewritten, then restored from the existing version under the add-only instruction. No customer-page sections or claims are removed in the current state. | 1 page | ⬜ preserve existing page |
| G.2.9 | Match `FAQPage` schema to visible FAQs. Homepage FAQ schema was already emitted by `FaqSection`; ISO guide and Security page FAQ schema now match visible questions. `/trust` is a redirect to `/security`. Industry, role and comparison FAQ schema added with their new visible FAQs. | 3+ shared templates | ✅ completed in final production build |
| G.2.10 | Remove redirect-only URLs from `app/sitemap.ts`: `/pr`, `/trust`, `/blog/reduce-rework-computer-vision` all `permanentRedirect` elsewhere. Exact-match exclusion added; `/trust/hallucination-free` stays. | 3 URLs | ✅ done 2026-11-28 |
| G.2.11 | Preliminary text comparison for five keyword clusters. The highest 5-word-shingle Jaccard similarity was 0.09. This suggests no obvious near-duplicate copy in the sampled page text; it is **not** a body-overlap percentage or a standalone merge rule. Preserve URLs and content; differentiate pages by intent and audience instead of merging. | 5 clusters | ✅ initial comparison 2026-11-28; semantic review remains |

Acceptance: re-run the Appendix A script in `CONTENT_STRATEGY_FRAMEWORK.md`; 0 pages with a doubled suffix, 0 titles over 60 characters, 1 H1 on every page.

## G.3 Wave 1 — Money pages (P1, complete; about 3,757 net words added)

| Page | Now | Target | New words | Status |
|---|---|---|---|---|
| `/` | 1,234 | 1,700 | +471 | ✅ 1,705 rendered words |
| `/field-inspection-software` | 574 | 1,100 | +572 | ✅ 1,146 rendered words |
| `/ai-defect-detection` | 445 | 1,200 | +747 | ✅ 1,192 rendered words |
| `/construction-software` (becomes the hub) | 457 | 1,100 | +659 | ✅ 1,116 rendered words |
| `/construction-management-software` | 535 | 1,100 | +623 | ✅ 1,158 rendered words |
| `/pricing` | 162 | 600 | +447 | ✅ 609 rendered words |
| `/how-it-works` | 694 | 900 | +238 | ✅ 932 rendered words |

Word counts were taken from generated production HTML after removing scripts, styles, header, footer and navigation. Existing page content was kept; new explanations, workflows, FAQs and examples were added. Examples added to the site are explicitly labeled illustrative.

Template for commercial pages (target 1,000 to 1,200 words): hero 40, pain 120, capability walk-through 5 blocks of about 80 words 400, example workflow 150, sample output link 60, where used 80, FAQ 5 questions 250, CTA and related links 30.

## G.4 Page templates and word ranges

| Page type | Words | Structure |
|---|---|---|
| Commercial / feature | 1,000 to 1,200 | Hero, pain, capability walk-through, example workflow, sample output, where used, FAQ, CTA |
| Industry | 1,100 to 1,400 | Hero, industry problems, how SpaceCapture handles each, example workflow, sample checklist, features used, FAQ, CTA |
| Role (`/who-we-serve`) | 700 to 1,000 | Hero, role problems, typical workflow, features used, FAQ, CTA |
| Comparison | 1,100 to 1,400 | Verdict, comparison table (same rows everywhere), 4 differences, fit and pricing, FAQ, CTA |
| Blog | 1,300 to 2,000 | Direct answer in first 60 words, 6 H2s, FAQ, CTA, 3 related posts |
| Glossary | 150 to 300 | 40 to 60 word definition, why it matters, example, 3 related terms, 1 product link |
| Tool | 300 to 600 | Tool, how to use, how calculated, 3 FAQs, CTA |
| Pricing | 500 to 700 | Plans, feature table, fit, 5 to 8 FAQs, CTA |
| Location | 500 to 700 with unique local content, otherwise `noindex` | See A.3.1 |

Verify every competitor claim on comparison pages against that vendor's public documentation before publishing.

## G.5 Wave 2 — Resolve overlapping intents (P1)

The pages below were not in the main nav; most were linked only from the footer. **Initial text comparison (2026-11-28):** 5-word-shingle Jaccard similarity peaked at 0.09 for the sampled pages. This points to low literal phrase overlap, but does not measure search-intent cannibalization or establish a duplicate threshold. No pages were merged or redirected. Preserve existing pages and strengthen their distinct audience, use case, examples, FAQs and internal links. Reassess intent using search queries and Search Console data before changing URLs.

| Intent cluster | Pages to keep | Differentiation to maintain |
|---|---|---|
| AI defect detection | `/ai-defect-detection`, `/defect-detection-ai`, `/ai-construction-defect-detection`, `/ai-detection` | Distinguish product overview, construction-specific explainer, alternative intent and interactive detection tool. Keep each page's existing content and URL. |
| Construction software / management | `/construction-software`, `/construction-management-software`, `/construction-site-management`, `/construction-field-software` | Make the umbrella page a chooser; focus management on coordination, site management on field execution, and field software on mobile capture. |
| Field / site / construction inspection | `/field-inspection-software`, `/site-inspection-software`, `/construction-inspection-software`, `/building-inspection-software` | Distinguish cross-industry inspection workflow, site-level workflow, construction QA/QC and building inspector audience. |
| HVAC | `/industries/hvac`, `/hvac-inspection-software` | Preserve both; distinguish industry/operations overview from specific inspection and service-form intent. |
| Property and home inspection | `/home-inspection-software`, `/property-inspection-software`, `/house-inspection-reports` | Preserve existing audience distinctions; cover residential inspector workflow, property-manager workflow and report/output intent respectively. |

Not yet measured, so check overlap first: project management, scheduling, contractor management, general contractor, civil, residential, modular, prefab, BIM, sustainable, cost, robotics.

After each merge: add the 301 in `next.config.ts`, remove the URL from `app/sitemap.ts`, update internal links, update `llms.txt`, and resubmit in Search Console (see A.6).

## G.6 Navigation and linking (P1)

| # | Task | Status |
|---|---|---|
| G.6.1 | Regroup `components/Navbar.tsx` into Solutions (industries and roles), Product, Learn, Resources, Compare, plus a Request Demo button. | ✅ grouped desktop dropdowns and matching mobile accordions; prior menu destinations retained |
| G.6.2 | Link every owner page from the nav or a hub. 14 of 48 measured pages have 2 or fewer body links. | 🟨 key workflows, hub links and new contextual related links added; complete owner-page link audit remains |
| G.6.3 | Add a related-content block (3 links) to every page type, per framework section 6.1. | ⬜ |
| G.6.4 | Keep all pages within 3 clicks of the homepage; add an HTML sitemap if not already present (see A.4.2). | ⬜ |

## G.7 Remaining waves and open decisions

| Wave | Scope | Status / measured result |
|---|---|---|
| 3 | 10 industry pages and 5 role pages; add a unique inspection workflow, role-specific rollout guidance and visible FAQ/schema without removing existing chapters | ✅ Added; production HTML average: industries 1,607 words (range 1,373–1,747); roles 1,117 (range 1,086–1,137). Existing content retained. |
| 4 | 6 `/compare/*` pages and alternatives; evaluation framework, pilot scorecard, current-feature verification caveat and visible FAQs/schema | ✅ Added; compare pages 1,391–1,605 words; alternatives 1,238–1,886 (15 routes, including dynamic entries). Existing comparison copy retained. |
| 5 | 8 substantive blog posts; deepen existing AI defect-detection explainer; add location-specific workflow guidance | ✅ Added; 8 selected blog posts 1,594–2,051 words; explainer 1,158 words; 20 locations average 960 words (range 910–1,109). Glossary content retained. |

Location policy for this implementation: preserve all existing location URLs and index settings; add local workflow depth using the current compliance and industry context fields. Review indexation in Search Console before any future index/noindex changes.

Word targets are planning ranges, not hard maximums. Because the owner requested add-only changes, existing content was not shortened to fit a ceiling; pages that naturally exceed the suggested upper range remain intact.

Remaining owner / operations follow-up:
1. Manually review the remaining 42 short and 47 long meta descriptions; do not mechanically truncate meaningful text.
2. FAQ/schema parity has been added for homepage, security, ISO guide, industry, role and comparison templates; run structured-data validation on rendered routes.
3. Keep all existing case-study and testimonial content in place per the add-only instruction. No additional customer proof has been created.
4. Finish the full navigation regroup and run a post-change metadata/Search Console audit.

## G.8 Quality gate (after every wave)

Re-measure every touched page. A page passes when:
- Word count is inside its range in G.4.
- It has exactly one H1 containing the topic.
- The title is 60 characters or fewer with one brand suffix.
- The meta description is 120 to 160 characters and unique.
- An FAQ heading exists where the template requires it, matching `FAQPage` schema.
- Required internal links are present.
- Every number is sourced or labelled illustrative, and nothing implies customers.

---

# Appendix — Files referenced

- `app/layout.tsx` — metadata, canonical, GTM/GA loading
- `app/robots.ts` — crawler rules
- `app/sitemap.ts` — sitemap generation
- `next.config.ts` — redirects/rewrites
- `components/JsonLd.tsx` — global schema
- `components/seo/ArticleSchema.ts` — Article schema
- `components/blog/BlogPostLayout.tsx` — blog post layout
- `components/faq-data.ts` — FAQ content
- `lib/location-data.ts` — location page data
- `lib/alternatives-data.ts` — alternatives page data
- `lib/glossary-data.ts` — glossary terms
- `lib/blog-data.ts` — blog posts
- `utils/sendDemoRequest.ts` — demo submission utility
- `components/Navbar.tsx` — main navigation (Phase G.6)
- `components/Footer.tsx` — footer links
- `components/seo/SoftwareSchema.ts`, `ServiceSchema.ts`, `LocalBusinessSchema.ts` — schema builders (Phase G.2.7)
- `docs/CONTENT_STRATEGY_FRAMEWORK.md` — reusable content method
- `docs/SPACECAPTURE_CONTENT_PLAN.md` — audit findings and word budgets
