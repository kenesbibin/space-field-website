# SpaceCapture Content Plan

Concrete application of [CONTENT_STRATEGY_FRAMEWORK.md](CONTENT_STRATEGY_FRAMEWORK.md) to spacecapture.ai. It is based on measurements taken on 2026-11-28: 48 of the 287 sitemap URLs on this site, and about 65 pages on the AnyLogic reference site.

Scope decisions from the brief:
- No customer proof is available, so proof-style sections are replaced by worked examples, sample outputs and product facts. Nothing is invented.
- Page count is out of scope. The plan changes depth, structure and ownership of existing pages.

## Implementation constraint (2026-11-28)

The owner instructed: preserve existing website content and add only. This supersedes any merge, redirect, pruning, replacement, `noindex` or content-removal recommendation below. No URLs, page sections, customer examples, testimonial copy or rating elements are to be removed as part of this content implementation. Future work should add depth and distinguish intents while retaining the existing material.

---

## 1. Where the site stands

Words are visible body copy (header, footer, nav and sidebar removed), measured the same way on both sites.

| Page type | Pages measured | SpaceCapture avg (range) | Reference avg | Proposed target | Gap |
|---|---|---|---|---|---|
| Homepage | 1 | 1,090 | 2,700 | 1,500 to 2,000 | +400 to +900 |
| Commercial pages (product and keyword variants) | 19 | 334 (220 to 521) | Feature 1,100, industry 1,250 | 1,000 to 1,200 | about +700 |
| Industry pages | 3 | 773 (622 to 858) | 1,250 | 1,100 to 1,400 | +330 to +630 |
| Role pages (`/who-we-serve`) | 1 | 126 | no equivalent | 700 to 1,000 | +570 to +870 |
| Comparison pages | 3 | 234 (191 to 318) | no equivalent | 1,100 to 1,400 | +870 to +1,170 |
| Alternatives pages | 3 | 259 (173 to 378) | no equivalent | 900 to 1,200 | +640 to +940 |
| Location pages | 3 | 220 (174 to 277) | no equivalent | 500 to 700, or noindex | see 4.6 |
| Tool pages | 3 | 260 (189 to 318) | no equivalent | 300 to 600 | up to +340 |
| Glossary terms | 4 | 120 (90 to 166) | no equivalent | 150 to 300 | +30 to +180 |
| Blog posts | 7 | 653 (272 to 874) | 2,100 recent | 1,300 to 2,000 | +650 to +1,350 |
| Resources | 3 | 250 (201 to 327) | no equivalent | 500 to 1,200 | varies |
| Pricing | 1 | 127 | no equivalent | 500 to 700 | +370 to +570 |

Bright spots:
- Industry pages are the closest to target and are the best base to build from.
- Commercial pages already carry an FAQ with `FAQPage` schema and a comparison table.
- `/faq` (1,570 words) and `/how-it-works` (657) are solid.
- Schema is broad: `Organization`, `SoftwareApplication`, `BreadcrumbList`, `FAQPage`, `Article`, `BlogPosting`, `LocalBusiness`, `Product`.

### Caveats on these numbers
- Samples are small for several types (1 to 4 pages). Treat the averages as indicative.
- The homepage may undercount if sections render on the client after load.
- Zero images were detected on almost every page, but lazy-loaded or SVG images may not register as `img` elements. Check visually before acting on it.
- AnyLogic CTA and link counts are not comparable with these, because that run counted header and footer links. They are left out of the table.

---

## 2. Findings, ranked

### F1. Commercial pages are thin (high impact)
19 measured pages average 334 words against a 1,000 to 1,200 target. Several share a structural pattern (for example, 8 H3s on seven different pages), which suggests one template with light variation. I did not diff the body text, so confirm before merging (see 4.1).

### F2. Overlapping pages compete for the same intents (high impact)
The main navigation does not link to any of these pages. They are reached through the footer and a few contextual links.

| Cluster | Pages (words) | Links in besides footer |
|---|---|---|
| AI defect detection | `/ai-defect-detection` (389), `/ai-defect-detection-construction` (424), `/defect-detection-ai` (273), `/ai-construction-defect-detection` (238), `/ai-detection` (238) | 1, 1, 0 and 0 for the last two measured |
| Construction software | `/construction-software` (384), `/construction-management-software` (465), `/construction-site-management` (279), `/construction-field-software` (281) | 1 each for the last two |
| Inspection | `/field-inspection-software` (500), `/construction-inspection-software` (258), `/site-inspection-software` (332), `/building-inspection-software` (384) | 8, 4, 2 |
| Industry vs keyword page | `/industries/hvac` and `/hvac-inspection-software` share the H1 "Master Your Service Workflows" | 0 for the keyword page |

### F3. Titles carry the brand twice (quick fix, 67 files)
The layout adds ` | SpaceCapture` through a title template, and 67 page files also hardcode `| SpaceCapture` in their own title, so pages render `... | SpaceCapture | SpaceCapture`. 22 of the 48 pages measured have titles over 60 characters and 9 are over 70.

### F4. Heading problems (quick fix)
- No H1: `/offline-field-inspection-app`, `/visual-form-builder`.
- Duplicate H1 across two pages: `/hvac-inspection-software` and `/industries/hvac`.
- Topic missing from the H1: `/ai-construction-defect-detection` ("See What Others Miss Completely.") and `/ai-detection` ("Upload for AI Detection").

### F5. Meta descriptions (quick fix)
12 of 48 are over 160 characters, 3 are under 100, and five pages share exactly 191 characters, which suggests a reused default. Confirm in source.

### F6. Existing review-rating markup (retained per add-only instruction)
`aggregateRating` of 4.8 from 120 reviews remains in the global and page schemas, with visible rating copy. These values were briefly removed and then restored after the owner clarified that existing site content must be preserved. The source of the values was not independently verified in this audit; retain them per instruction and verify their provenance before any future change.

A related wording check: `/customers` contains customer names, logos, testimonials and case-study claims. The owner directed that existing examples be preserved, so this plan does not propose removing or rewriting that page. Additive content should not extend those claims without evidence.

### F7. Weak internal linking on key pages
14 of 48 measured pages have 2 or fewer internal links in the body, including `/how-it-works`, `/customers`, `/construction-inspection-software` and `/site-inspection-software`.

### F8. Thin supporting content
`/who-we-serve/*` (about 130 words), pricing (127), comparison pages (about 190 to 320) and resources (150 to 330) are all well below what a buyer needs to decide.

---

## 3. Target architecture

Keep URLs where possible. Restructure the navigation and ownership first, and only move or redirect URLs when a merge is justified. This avoids redirect churn and indexing risk.

### 3.1 Navigation (5 items plus CTA)

| Nav item | Contains | Existing pages |
|---|---|---|
| Solutions | Industries, then roles | `/industries/*` (10), `/who-we-serve/*` (5) |
| Product | Capability pages | `/field-inspection-software`, `/ai-defect-detection`, `/offline-field-inspection-app`, `/visual-form-builder`, `/reports`, `/integrations`, `/core-functions`, `/access-control`, `/hosting` |
| Learn | Teaching content | `/glossary`, `/how-it-works`, `/faq`, new explainer hubs |
| Resources | Practical assets | `/blog`, `/tools/*`, `/resources/*`, `/sample-inspection-reports` |
| Compare | Evaluation | `/compare/*`, `/alternatives/*` |
| CTA button | Conversion | `/request-a-demo`, `/pricing` |

Footer: company (`/about-us`, `/careers`, `/newsroom`, `/pr`), trust (`/trust`, `/security`, `/privacy-policy`), locations, and the full product list.

### 3.2 Intent ownership (additive differentiation)

Use the table to give existing pages distinct roles. The preliminary 5-word-shingle comparison found low literal phrase overlap (peak Jaccard similarity 0.09) in the sampled clusters; this does not establish search-intent overlap. Per the add-only instruction, preserve current URLs and pages. Differentiate by adding unique audience, workflow, examples, FAQs and internal links. Do not merge or redirect pages under this plan.

| Intent cluster | Pages to keep | Additive differentiation |
|---|---|---|
| AI defect detection | `/ai-defect-detection`, `/defect-detection-ai`, `/ai-construction-defect-detection`, `/ai-detection` | Distinguish product overview, construction-specific explainer, alternative intent and interactive tool |
| AI detection API | `/ai-detection-api`, `/alternatives/ai-detection-api` | Keep both; distinguish API information from comparative alternative intent |
| Construction software / management | `/construction-software`, `/construction-management-software`, `/construction-site-management`, `/construction-field-software` | Give umbrella, management, site execution and mobile capture pages distinct sections and internal links |
| Field / site / construction inspection | `/field-inspection-software`, `/site-inspection-software`, `/construction-inspection-software`, `/building-inspection-software` | Distinguish cross-industry inspection, site workflow, QA/QC and building-inspector audience |
| HVAC | `/industries/hvac`, `/hvac-inspection-software` | Distinguish sector operations from the specific inspection and service-form task |
| Property and home inspection | `/home-inspection-software`, `/property-inspection-software`, `/house-inspection-reports` | Preserve audience distinctions and add relevant workflow examples |

The generic construction pages (project management, scheduling, contractor management, general contractor, civil, residential, modular, prefab, BIM, sustainable, cost, robotics) remain in place. Add audience-specific examples and link them from relevant hubs; do not merge them under the current instruction.

---

## 4. Page templates with word budgets

Section budgets add up to the target. They are written for a product with no customer logos. See the framework's Phase 3 and 4 for the full rules.

### 4.1 Commercial or feature page (target 1,000 to 1,200)

| # | Section | Words |
|---|---|---|
| 1 | Hero: outcome H1, one-line promise, primary CTA | 40 |
| 2 | Pain: what goes wrong without this | 120 |
| 3 | Capability walk-through: 5 blocks of about 80 words, each under its own H3 | 400 |
| 4 | Example workflow: one worked scenario, step by step, labelled illustrative | 150 |
| 5 | Sample output: link to a sample report or checklist | 60 |
| 6 | Where it is used: links to 3 industry pages | 80 |
| 7 | FAQ: 5 questions, with `FAQPage` schema | 250 |
| 8 | Closing CTA and 3 related links | 30 |

### 4.2 Industry page (target 1,100 to 1,400)

| # | Section | Words |
|---|---|---|
| 1 | Hero | 40 |
| 2 | Industry problems: 4 blocks of about 60 words | 240 |
| 3 | How SpaceCapture handles each: 4 blocks of about 70 words | 280 |
| 4 | Example workflow | 200 |
| 5 | Sample checklist or report | 80 |
| 6 | Features used: links to 3 to 5 feature pages | 80 |
| 7 | FAQ: 5 questions | 250 |
| 8 | CTA | 30 |

### 4.3 Role page, `/who-we-serve/*` (target 700 to 1,000)

| # | Section | Words |
|---|---|---|
| 1 | Hero | 40 |
| 2 | The role's day-to-day problems: 3 blocks | 180 |
| 3 | A typical workflow with SpaceCapture | 250 |
| 4 | Features used | 100 |
| 5 | FAQ: 4 questions | 200 |
| 6 | CTA | 30 |

### 4.4 Comparison page (target 1,100 to 1,400)

| # | Section | Words |
|---|---|---|
| 1 | Verdict: who should pick which | 100 |
| 2 | Comparison table: the same rows on every comparison page | 150 |
| 3 | Differences that matter: 4 blocks of about 120 words | 480 |
| 4 | Fit and pricing: verifiable facts only | 120 |
| 5 | FAQ: 5 questions | 250 |
| 6 | CTA | 30 |

Verify every competitor claim against that vendor's own public documentation before publishing.

### 4.5 Blog post (target 1,300 to 2,000)

| # | Section | Words |
|---|---|---|
| 1 | Opening: direct answer in the first 60 words | 60 |
| 2 | Body: 6 H2s of about 200 words, question or topic style | 1,200 |
| 3 | FAQ: 3 questions | 180 |
| 4 | Closing CTA and 3 related posts | 60 |

### 4.6 Smaller types

| Type | Target | Structure |
|---|---|---|
| Glossary term | 150 to 300 | Definition (40 to 60 words), why it matters, example, 3 related terms, 1 product link |
| Tool page | 300 to 600 | Tool, how to use it, how results are calculated, 3 FAQs, CTA |
| Pricing | 500 to 700 | Plans, feature table, who each plan fits, 5 to 8 FAQs including billing and security |
| Location | 500 to 700 with locally specific content (codes, climate-related defects), otherwise `noindex` | Follow the earlier SEO plan, section A.3.1 |

---

## 5. Backlog

### Wave 0: no new copy needed
| # | Task | Scope |
|---|---|---|
| 0.1 | Remove the duplicate brand suffix from page titles | 67 files; keep the layout template |
| 0.2 | Fix headings: add missing H1s, make the two HVAC H1s distinct, put the topic in the two weak H1s | 6 pages |
| 0.3 | Bring meta descriptions to 120 to 160 characters and find the shared default | about 15 pages |
| 0.4 | Remove `aggregateRating` until real reviews exist (**needs your approval**) | 9 files |
| 0.5 | Reword the `/customers` headline so it does not imply proof | 1 page |
| 0.6 | Add navigation grouping per 3.1 | `components/Navbar.tsx` |

### Wave 1: money pages
| Page | Now | Target | Words to write |
|---|---|---|---|
| `/` | 1,090 | 1,700 | +610 |
| `/field-inspection-software` | 500 | 1,100 | +600 |
| `/ai-defect-detection` (absorbs merged pages) | 389 | 1,200 | +811 |
| `/construction-software` (becomes the hub) | 384 | 1,100 | +716 |
| `/construction-management-software` (absorbs merged pages) | 465 | 1,100 | +635 |
| `/pricing` | 127 | 600 | +473 |
| `/how-it-works` | 657 | 900 | +243 |

New copy for wave 1: about 4,090 words.

### Wave 2: resolve overlaps
Run the text diff, decide each row in 3.2, then add 301 redirects, update the sitemap and internal links, and resubmit in Search Console.

### Wave 3: segment pages
- 10 industry pages to 1,100 to 1,400 words each. About +430 each if the three measured are typical.
- 5 role pages to 700 to 1,000 words each. About +670 each.

### Wave 4: evaluation pages
- 6 `/compare/*` pages to 1,100 to 1,400 words.
- Alternatives: start with the 5 most searched competitors, then continue.

### Wave 5: authority content
- Upgrade the 8 best-performing blog posts to 1,300 to 2,000 words.
- Add one explainer hub, "What is AI defect detection in construction?", using the `/ai-defect-detection-construction` page, linked to the glossary and blog.
- Glossary: expand the top 20 terms by search interest to 150 to 300 words. Leave the rest.
- Locations: keep the top tier indexed with unique local content, and `noindex` the rest.

---

## 6. Checks after each wave

Re-run the measurement script in Appendix A of the framework on every page touched. A page passes when:

- Words are inside the page-type range.
- It has exactly 1 H1 that contains the topic.
- The title is 60 characters or fewer, with one brand suffix.
- The meta description is 120 to 160 characters and unique.
- An FAQ heading exists wherever the template requires one, and matches `FAQPage` schema.
- It has at least the required internal links from framework section 6.1.
- Every number is sourced or labelled illustrative, and no claim implies customers.

---

## 7. Implementation progress (2026-11-28)

Implemented as additive work. Existing site sections, URLs, case-study content, rating elements and location index settings are preserved. No commit or push was made.

| Workstream | Completed additions | Production HTML measurement |
|---|---|---|
| Wave 1 money pages | Added workflow context, examples, FAQs, evaluation guidance and related links to the seven priority pages. | Homepage 1,705; field inspection 1,144; AI defect detection 1,190; construction software 1,114; construction management 1,156; pricing 609; how-it-works 932 words. |
| Wave 3 industries and roles | Added a sector-specific workflow, checklist and visible FAQ with FAQPage schema to industry pages; added role-specific workflows and FAQs to audience pages. | 10 industries: 1,373–1,747 words. 5 roles: 1,086–1,137 words. |
| Wave 4 comparisons and alternatives | Added a shared evaluation guide, pilot scorecard, verification caveat and FAQs/schema on compare pages; preserved existing comparison copy. | 6 compare pages: 1,391–1,605 words. Alternatives: 1,238–1,886 words (15 routes, including dynamic entries). |
| Wave 5 blog and location depth | Added topic-specific workflow and limitation guidance to 8 blog posts; expanded the existing AI defect-detection explainer; added locally contextualized inspection planning to all location pages. | 8 selected blog posts: 1,594–2,051 words. Explainer: 1,158 words. 20 locations: 910–1,109 words. |
| Navigation | Added Solutions and Learn categories to the existing Products dropdown; all prior entries remain. | Full navigation regroup still open. |
| Metadata | Short, duplicate or default metadata was improved; titles were checked across all sitemap URLs. | 0 titles over 60 characters; 198/287 descriptions are 120–160 chars, 42 are shorter, 47 longer. Meta description review remains. |
| Verification | `npx tsc --noEmit -p tsconfig.json` and `npm run build` both pass. | 316 static routes generated. Next.js warns about multiple lockfiles and inferred workspace root; unrelated to content changes. |

The word ranges are planning targets rather than reasons to remove existing copy. Some expanded pages exceed the suggested upper range because existing content was retained. The final pass should identify opportunities for future additions or restructuring, not silently truncate content.

### Follow-up still open

1. Manually review the remaining short and long meta descriptions; do not mechanically truncate meaningful text.
2. Run structured-data validation on rendered homepage, Security, ISO guide, industry, role and comparison pages.
3. Complete the full navigation regroup and re-run metadata/render audits.
4. Review AI citation, crawl/indexation and conversion metrics in Search Console and analytics after deployment by the site owner.
