# CLAUDE.md — AlviSEO

This file gives Claude Code persistent context on this project. Read this before starting any session. Keep this file updated as decisions are made — do not let context drift between this file and what's actually built.

---

## Project Overview

**AlviSEO** is an all-in-one SEO SaaS platform built to compete with major players (Ahrefs, SEMrush, Surfer SEO) by unifying strategy, execution, and monitoring into connected modules — rather than isolated point tools.

**Primary users:** Mixed — SEO agencies/professionals, bloggers/content creators, e-commerce businesses. Build modules flexible/configurable enough to serve all three, not hard-coded to one segment.

**Built with:** Claude + Claude Code, on a token-limited Pro plan. **Token efficiency is a first-class constraint on every session — see Working Principles below.**

---

## Modules (Summary)

Full detailed specs live in `saas-project-spec.md` — this is a quick-reference summary. Always check the full spec for a module before building it.

1. **Site Architecture Recommendation** — Generates tailored sitemap, page-level SEO/AI-search data, content blueprints (headings/entities/UI placement), and topical cluster + internal linking strategy. Works for new and existing sites. 4-screen pattern.
2. **E-commerce Product Categorization & Optimization** — Companion to Module 1. Clusters products into category/sub-category (AI-generated, aligned to standard taxonomy), shows category importance, surfaces optimization gaps (schema/content/template/copy/entities), flags high-potential existing products. 4-screen pattern.
3. **Off-Page / Backlink Tracking** — Tracks vendor spend, backlinks acquired, anchor text/referring domain rollups, competitor backlink benchmarking, optional negotiation proof docs, AI-assisted citation checklist. Dashboard/table pattern (not 4-screen). **← Currently being built.**
4. **Rank & Visibility Tracking** — Tracks traditional SERP rank + AI search visibility together. Automated alerts on drops/stagnation + on-demand deep-dive suggestions. Dashboard/table pattern.
5. **Content Freshness Alerts** — Periodic (monthly) scan flags content with outdated facts or missing new information, with update suggestions. Standalone, alert-based.

**Shared pattern across modules:** intake → AI processing (often combined with third-party SEO API data) → structured output screens/dashboards → actionable suggestions. This shared shape should inform shared backend/engine design — avoid building 5 bespoke pipelines.

---

## Working Principles (Token Efficiency)

These rules apply to every Claude Code session on this project:

1. **One well-scoped task per session.** Don't ask for "build module X" — ask for one layer at a time: schema, then endpoint, then UI component. Tight scope = less exploration = fewer tokens.
2. **Build one vertical slice first.** Module 3 is the current vertical slice (see Decisions Log) — build it fully (DB → backend → frontend) before replicating patterns to other modules. Don't build shared infra speculatively before it's proven on one module.
3. **Prefer targeted edits over full-file regeneration.** Once a file exists, request specific diffs/changes, not a full rewrite, unless the file is genuinely being restructured.
4. **Reuse the module engine.** Modules share an intake → AI processing → output pattern. Build this once as a configurable engine, not 5 separate implementations.
5. **Commit small, commit often.** Small git commits limit the cost of any rollback or re-diagnosis.
6. **Don't re-litigate decisions.** Check the Decisions Log below before asking the user (or guessing) about something already decided.
7. **No speculative scaffolding.** Don't generate extra boilerplate, alternate implementations, or "just in case" code paths not requested.

---

## Decisions Log

*(Append here as architecture/tech decisions are made — date + decision + brief why)*

- **Project name:** AlviSEO
- **Frontend/Backend:** Next.js (App Router) — Claude-fluent, free, full-stack
- **Database/Auth/Storage:** Supabase free tier — less custom backend code = fewer tokens
- **Hosting:** Vercel free tier (Next.js) + Supabase (DB)
- **SEO Data:** No paid API yet — AI-generated placeholder data via an abstracted data-service layer, swappable for a real API later
- **No org/team layer for now** — single-user auth only; multi-tenant structure deferred until a module actually needs it
- **First module to build (vertical slice): Module 3 — Off-Page/Backlink Tracking** — chosen over Module 1 for being more contained/dashboard-style
- **2026-06-28 — Project scaffolded:** Next.js 15 App Router, TypeScript, Tailwind CSS v3, `@supabase/ssr` for auth/clients, email/password auth only (single-user, no orgs/roles). Module 3 DB migration written, not yet applied.

---

## Tech Stack

- **Frontend/Backend:** Next.js 15 (App Router) — single full-stack framework, free to run, most well-documented stack for Claude Code = fewer mistakes, fewer tokens spent.
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Database / Auth / Storage:** Supabase (free tier) — Postgres + built-in Auth (`@supabase/ssr`) + file storage. Avoids writing custom auth/upload systems from scratch = significantly less code to generate.
- **Hosting:** Vercel (free tier) for the Next.js app; Supabase hosts the DB.
- **AI/LLM:** Anthropic API (Claude) — powers all AI processing across modules (categorization, content blueprints, suggestions, etc.)
- **SEO Data Source:** No paid third-party SEO API initially. AI-generated **predictable/estimated data** stands in as a placeholder. The data-fetching layer must be abstracted (single interface/service, not scattered calls) so a real API (e.g. DataForSEO) can be swapped in later without restructuring the app.

## Conventions

- **Folder structure:** `src/app/` (App Router), route groups `(auth)` for login/signup, `(app)` for protected shell
- **Components:** `src/components/` — shared UI components (Sidebar, Topbar, ComingSoon)
- **Supabase clients:** `src/lib/supabase/client.ts` (browser), `src/lib/supabase/server.ts` (server/RSC)
- **Auth actions:** `src/app/actions/auth.ts` — server actions using `useActionState` on the client side
- **Route paths:** `/dashboard`, `/backlink-tracking`, `/site-architecture`, `/ecommerce`, `/rank-visibility`, `/content-freshness`
- **Migrations:** `supabase/migrations/<timestamp>_<description>.sql`
- **Auth pattern:** Supabase `@supabase/ssr` package; middleware at `src/middleware.ts` handles session refresh + route protection

---

## Current State / Next Step

- ✅ Project scaffolded (Next.js, Tailwind, Supabase auth, app shell, route structure)
- ✅ Module 3 migration file written: `vendors`, `backlinks`, `citations` tables
- ⬜ **Next:** Apply the migration to Supabase, then build Module 3 Session 2 (vendor & spend dashboard UI)

---

## Open Questions (Cross-Module)

- Shared "module engine" design — what's the common interface across intake/processing/output?
- Token-spend/credit system mechanics (referenced in Module 1, likely applies platform-wide)
- Multi-tenant/team/role structure (referenced in Module 3, likely platform-wide need) — explicitly deferred for now
- Exact structure of the "predictable data" placeholder layer — what realistic values/ranges should AI-generated estimates fall within so the UI looks credible during development