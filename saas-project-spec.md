# AlviSEO — Project Spec

> Living document. Updated module by module as we plan the full platform.

## Project Overview
An all-in-one SEO platform designed to compete with major players (Ahrefs, SEMrush, Surfer SEO, etc.) by covering a broad range of strategies: semantic SEO, programmatic SEO, parasite SEO, and more — unified into connected modules rather than isolated tools.

**Primary users:** Mixed — agencies/SEO professionals, bloggers/content creators, e-commerce businesses. Modules should be flexible/configurable enough to serve all three rather than hard-coded to one segment.

---

## Module 1: Site Architecture Recommendation

### Problem it solves
Most business owners don't know what pages their site should even have until an SEO specialist tells them. This module automates that expertise — generating a tailored site architecture based on the business's actual niche, location (if local), strengths, and USPs, rather than a generic template.

**Example of differentiation:** An Australian SEO agency specializing in link building needs a fundamentally different architecture than a Mexican agency specializing in semantic/local SEO — same industry, different strategic structure based on positioning.

### Scope
- ✅ Supports **new websites** (architecture from scratch)
- ✅ Supports **existing websites** (audit + restructure recommendation)

### Data Intake
- **Method:** Hybrid — structured onboarding form (niche, location, services, USPs) **+** AI-driven conversational follow-up questions to dig deeper into strengths/positioning that a form can't fully capture.

### Data Sources (for keyword/query data)
- **Hybrid:** Third-party SEO data APIs (e.g. Ahrefs/SEMrush/DataForSEO — TBD which) combined with AI reasoning to fill gaps, contextualize, and generate AI-search-specific query angles that pure keyword APIs don't cover.

### Output: 4 Screens

**Screen 1 — Website Architecture**
The recommended sitemap/page hierarchy, tailored to niche, location, USPs, and (for existing sites) informed by current structure/audit findings.

**Screen 2 — Page-Level Data**
Per page in the architecture:
- Importance/priority score for the page
- Relevant traditional search keywords & queries
- Relevant AI-search/answer-engine queries (AEO/GEO angle)
- Other key on-page SEO data points

**Screen 3 — Content Strategy / On-Page Blueprint**
- Heading structure (H1/H2/H3...)
- Required entities/NLP terms per section (semantic SEO layer)
- UI/placement guidance per heading (eyebrow text, main heading, sub-hero, card heading, etc.) — ties content directly to design/copywriting execution
- Copywriting style guidance per section
- Optional: spend extra tokens to generate a fully optimized content draft (not just structure)

**Screen 4 — Topical Cluster & Internal Linking**
- Full topical cluster of supporting blog content around each pillar
- Complete internal linking strategy: blog↔blog, blog↔pillar, pillar/blog↔homepage

### Open Questions / To Decide Later
- Which specific SEO data API(s) to integrate (Ahrefs API / SEMrush API / DataForSEO / combination)
- How "existing site audit" pulls in current site data (crawl? GSC integration? manual URL input?)
- Token-spend mechanics for Screen 3 content generation (credits system?)

---

## Module 2: E-commerce Product Categorization & Optimization
*(Companion/extension to Module 1, dedicated to ecommerce)*

### Problem it solves
For ecommerce sellers who know their products well but don't know how to organize them into an SEO-friendly category/sub-category structure, or where their product pages are weak.

### Data Intake
- **Method:** Both CSV/spreadsheet upload **and** direct platform integration (Shopify, WooCommerce, etc.) supported.

### Category Assignment Logic
- AI-generated categories/sub-categories, but aligned to a **standard taxonomy** (e.g. Google Product Taxonomy) rather than fully freeform — ensures compatibility with platforms, schema, and shopping feeds while still being tailored per business.

### Output: 4 Screens

**Screen 1 — Category Clustering**
All products clustered into category and sub-category groups.

**Screen 2 — Category Importance Metrics**
Importance/priority metrics per category and sub-category (search volume, competitiveness, revenue potential, etc. — exact metric set TBD).

**Screen 3 — Optimization Gaps** *(unique to this module)*
Surfaces specific weaknesses per product/category:
- Schema markup gaps
- Content gaps
- Template/structural issues
- Copywriting style issues
- Missing entities/NLP terms

**Screen 4 — Potential Products**
Highlights **existing products with the highest growth/ranking potential** — i.e. products already in the catalog that are under-optimized relative to their opportunity (not new product ideas, not competitor gap analysis).

### Open Questions / To Decide Later
- Exact metric set for Screen 2 (category importance)
- Which standard taxonomy to standardize on (Google Product Taxonomy vs platform-native categories)
- Scoring logic for "growth/ranking potential" in Screen 4 (what signals feed into it — current rank, search volume, competitor gap, conversion data?)

---

## Module 3: Off-Page / Backlink Tracking & Management
*(Different UI pattern from Modules 1 & 2 — dashboard/table-based, not 4-screen)*

### Problem it solves
Companies/team leads who hire one or multiple SEO agencies/freelancers for off-page work (or manage an in-house off-page team) need visibility into spend, output, and link quality — across vendors, not just per-site.

### Core Components

**1. Vendor/Spend Tracking**
- Budget spent per agency/freelancer
- Backlinks acquired per spend (cost-per-link, ROI-style view)

**2. Backlink Data Tracking**
- Per-backlink data: anchor text, referring domain, target URL
- Rollups: most commonly used anchor texts, referring domain patterns

**3. Backlink Logging Method**
- **Hybrid:** Manual entry (by team/agency) **+** auto-verification via backlink API (e.g. Ahrefs/SEMrush/etc.) to confirm links actually went live as reported.

**4. Competitive Benchmarking**
- Pulls backlink data from common competitors in the industry to suggest link-building targets/strategy based on what top players' link profiles look like.

**5. Documentation/Proof Layer**
- Attach PDF/screenshots of contract or negotiation chat with webmaster, per backlink.
- **Optional** — not required for cases like organic guest-author placements, only relevant for paid/negotiated placements.

**6. Citation Checklist**
- Trackable checklist for citations and other foundational off-page link types (directories, etc.)
- **AI-enhanced:** suggests which specific citations/links are missing for that niche (not just a generic static list).

### UI Pattern
Unlike Modules 1 & 2, this module is **dashboard/table-based** rather than the 4-screen narrative flow — reflects its nature as an ongoing tracking/management tool rather than a one-time strategic output.

### Open Questions / To Decide Later
- Which backlink API(s) to integrate for auto-verification
- How competitor backlink data is sourced (same API? separate competitor-tracking flow?)
- Multi-vendor permission structure (can agencies see each other's data, or fully siloed per vendor?)

---

## Module 4: Rank & Visibility Tracking
*(Dashboard/table-based, same pattern as Module 3)*

### Problem it solves
Tracking isn't just about traditional Google rankings anymore — visibility in AI search (AI Overviews, ChatGPT, Perplexity, etc.) matters too. This module tracks both and proactively suggests how to improve or maintain position, rather than just reporting numbers.

### What's Tracked
- **Traditional search rankings** — Google SERP position over time, per keyword/page
- **AI search visibility** — presence/citation in AI Overviews, AI chat answer engines, etc.
- Both tracked **together**, not as separate siloed reports — likely a unified visibility score or side-by-side view per page/keyword.

### Suggestions Engine
- **Automated alerts** — system flags rank drops or stagnation and proactively surfaces suggestions without the user asking.
- **On-demand deep-dive** — user can request a deeper analysis/suggestion set for a specific page or keyword at any time.

### UI Pattern
Dashboard/table-based, consistent with Module 3 — ongoing monitoring tool, not a one-time strategic output like Modules 1 & 2.

### Relationship to Other Modules
- Feeds off of / complements Module 1 (architecture/content) and Module 3 (off-page) — ranking drops here could be diagnosed by gaps surfaced in those modules (e.g. a content gap from Module 1's Screen 3, or a backlink falling off from Module 3).

### Open Questions / To Decide Later
- Which rank-tracking API/data source (and how AI-search visibility is actually measured/detected — this space lacks mature tooling)
- How "stagnation" is defined for triggering automated alerts (no movement for X days? plateau detection?)
- Whether suggestions here are read-only recommendations, or can push direct changes back into Module 1/3 (e.g. auto-create a task)

---

## Module 5: Content Freshness Alerts
*(Standalone module)*

### Problem it solves
Published content goes stale over time — outdated stats, old pricing, missed industry developments — and clients rarely notice until rankings already drop. This module proactively flags content that needs updating, which is a strong, visible "we're on top of this" value-add for clients.

### Trigger Conditions
Alerts fire on **both**:
- **Outdated facts/data within the content** — old stats, pricing, year references, deprecated info
- **New information now available that the content doesn't cover** — industry/competitor developments the page should be updated to reflect

### Detection Method
- **Periodic scan** (e.g. monthly) rather than continuous real-time monitoring — system re-checks published pages against current web/industry data on a schedule and flags drift.

### Output
- Alert per page, with explanation of *what* changed and a suggestion on *how* to update the content to stay fresh.

### Relationship to Other Modules
- Distinct from Module 4 (Rank & Visibility Tracking) — this is proactive content-decay detection, not reactive to rank drops. The two could surface alerts side-by-side in a shared notifications view later, but operate independently.
- Could eventually feed back into Module 1's content blueprint (Screen 3) when generating the "how to update" suggestion.

### Open Questions / To Decide Later
- How "current web/industry data" is sourced for comparison (web search API? curated industry data feeds? per-niche source list?)
- Scan frequency — fixed monthly for all, or configurable per page/client tier?
- How suggestions are delivered — simple diff/redline of what to change, or full rewritten section?

---

## Modules Pending Definition
*(To be added as we go)*

---

## Architecture & Tech Stack
*(To be defined after all modules are mapped)*