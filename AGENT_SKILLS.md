# `AGENT_SKILLS.md` — Full-Stack Web & SEO Engineering Protocol

> Executable specification and curated GitHub Agent Skills stack for Google Antigravity IDE.
> All 31 referenced skills are installed locally under [`.agents/skills/`](./.agents/skills/) and tracked in [`.agents/skills-manifest.json`](./.agents/skills-manifest.json).

---

## Quick Skill Routing Table

| Lifecycle Phase | Installed Skills (`.agents/skills/<name>/SKILL.md`) | Upstream Repository (GitHub Stars, 2026-12-27) |
| :--- | :--- | :--- |
| **1. UI/UX & Design System** | [`frontend-design`](./.agents/skills/frontend-design/SKILL.md) | `anthropics/skills` (212.5k★) |
| | [`ui-ux-pro-max`](./.agents/skills/ui-ux-pro-max/SKILL.md), [`design-system`](./.agents/skills/design-system/SKILL.md) | `nextlevelbuilder/ui-ux-pro-max-skill` (172.9k★) |
| | [`impeccable`](./.agents/skills/impeccable/SKILL.md) | `pbakaus/impeccable` (131.2k★) |
| | [`emil-design-eng`](./.agents/skills/emil-design-eng/SKILL.md) | `emilkowalski/skills` (68.4k★) |
| | [`web-design-guidelines`](./.agents/skills/web-design-guidelines/SKILL.md) | `vercel-labs/agent-skills` (36.4k★) |
| | [`accessibility`](./.agents/skills/accessibility/SKILL.md) | `addyosmani/web-quality-skills` (3.4k★) |
| **2. Frontend & Semantic HTML** | [`typescript-patterns`](./.agents/skills/typescript-patterns/SKILL.md) | `affaan-m/ECC` (329.7k★) |
| | [`next-performance`](./.agents/skills/next-performance/SKILL.md), [`next-bundle-optimizer`](./.agents/skills/next-bundle-optimizer/SKILL.md) | `vercel/next.js` (144.1k★) |
| | [`vercel-react-best-practices`](./.agents/skills/vercel-react-best-practices/SKILL.md), [`vercel-composition-patterns`](./.agents/skills/vercel-composition-patterns/SKILL.md) | `vercel-labs/agent-skills` (36.4k★) |
| **3. Backend, Data & Security** | [`api-design`](./.agents/skills/api-design/SKILL.md), [`prisma-patterns`](./.agents/skills/prisma-patterns/SKILL.md), [`fastapi-patterns`](./.agents/skills/fastapi-patterns/SKILL.md), [`web-perimeter-owasp-2025-audit`](./.agents/skills/web-perimeter-owasp-2025-audit/SKILL.md) | `affaan-m/ECC` (329.7k★) |
| | [`security-audit`](./.agents/skills/security-audit/SKILL.md) | `cloudflare/security-audit-skill` (90.4k★) |
| | [`supabase-postgres-best-practices`](./.agents/skills/supabase-postgres-best-practices/SKILL.md) | `supabase/agent-skills` (3.3k★) |
| **4. Core Web Vitals & Assets** | [`fix-layout-shift`](./.agents/skills/fix-layout-shift/SKILL.md) | `emilkowalski/skills` (68.4k★) |
| | [`core-web-vitals`](./.agents/skills/core-web-vitals/SKILL.md), [`performance`](./.agents/skills/performance/SKILL.md) | `addyosmani/web-quality-skills` (3.4k★) |
| **5. Technical & On-Page SEO** | [`site-architecture`](./.agents/skills/site-architecture/SKILL.md) | `coreyhaines31/marketingskills` (68.6k★) |
| | [`seo-audit`](./.agents/skills/seo-audit/SKILL.md), [`seo-technical`](./.agents/skills/seo-technical/SKILL.md), [`seo-schema`](./.agents/skills/seo-schema/SKILL.md), [`seo-sitemap`](./.agents/skills/seo-sitemap/SKILL.md) | `AgriciDaniel/claude-seo` (37.0k★) |
| | [`seo`](./.agents/skills/seo/SKILL.md) | `addyosmani/web-quality-skills` (3.4k★) |
| **6. Analytics & Verification** | [`verification-loop`](./.agents/skills/verification-loop/SKILL.md) | `affaan-m/ECC` (329.7k★) |
| | [`webapp-testing`](./.agents/skills/webapp-testing/SKILL.md) | `anthropics/skills` (212.5k★) |
| | [`analytics`](./.agents/skills/analytics/SKILL.md) | `coreyhaines31/marketingskills` (68.6k★) |
| | [`web-quality-audit`](./.agents/skills/web-quality-audit/SKILL.md) | `addyosmani/web-quality-skills` (3.4k★) |

---

## 1. UI/UX & Design System Execution

* **Activate skills:** `frontend-design`, `ui-ux-pro-max`, `design-system`, `impeccable`, `emil-design-eng`, `web-design-guidelines`, `accessibility`.
* **Design Tokens & Layout:**
  * Enforce a strict mobile-first responsive grid (`375px` → `768px` → `1280px`).
  * Maintain WCAG AA contrast ratios (`≥ 4.5:1` for body text, `≥ 3:1` for large text/UI components).
  * Use semantic spacing scales, clear visual hierarchy, and max-width reading containers (`65ch–75ch`).
* **Navigation & Conversion Flow:**
  * Keep navigation flat: any target page must be reachable within `≤ 3` clicks.
  * Ensure every interactive element has visible `:hover`, `:focus-visible`, and `:disabled` states, plus minimum touch targets (`44x44px`).
* **Design-to-Code Ingestion:**
  * When given Figma/Stitch exports or reference screenshots, extract exact hex tokens, border radii, typography scales, and component states into Tailwind/CSS variables before building pages.

## 2. Frontend Architecture & Semantic HTML

* **Activate skills:** `vercel-react-best-practices`, `vercel-composition-patterns`, `next-performance`, `next-bundle-optimizer`, `typescript-patterns`.
* **Tech Stack Standard:**
  * Build with **Next.js (App Router)**, **React**, **TypeScript** (strict mode), and **Tailwind CSS** (with ShadCN UI primitives where appropriate).
  * Default to **Server Components (SSR/SSG)** for all indexable pages so crawlers receive complete HTML on initial load; isolate `"use client"` strictly to interactive leaves.
* **Semantic Markup Rules:**
  * Enforce strict heading hierarchy: exactly one `<h1>` per route, followed sequentially by `<h2>` and `<h3>` (never skip levels for styling).
  * Use semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) instead of nested `<div>` soup.
  * Include descriptive `aria-label` attributes on icon-only buttons and `<label>` bindings on all form inputs.

## 3. Backend, Data Layer & Security

* **Activate skills:** `api-design`, `supabase-postgres-best-practices`, `prisma-patterns`, `fastapi-patterns`, `security-audit`, `web-perimeter-owasp-2025-audit`.
* **API & Database:**
  * Implement type-safe API routes / Server Actions (Next.js or FastAPI) with input validation using **Zod** or **Pydantic**.
  * Integrate relational/realtime backends (Supabase PostgreSQL / Prisma) with Row-Level Security (RLS) policies enabled on all user-facing tables.
* **Security & Environment:**
  * Never hardcode secrets; validate `.env` schemas at build time.
  * Enforce HTTPS redirects, CORS restrictions, rate limiting on public forms/APIs, and sanitized user inputs to prevent XSS/SQLi.

## 4. Core Web Vitals & Asset Optimization

* **Activate skills:** `core-web-vitals`, `performance`, `fix-layout-shift`, `next-bundle-optimizer`, `next-performance`.
* **Targets:** `LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`.
* **Execution Rules:**
  * Use `next/image` with explicit `width` and `height` (to prevent layout shift), modern formats (`WebP`/`AVIF`), `priority` on above-the-fold hero images, and lazy loading below the fold.
  * Load fonts via `next/font` with `display: swap` to eliminate FOIT/FOUT.
  * Dynamically import heavy client libraries (`next/dynamic`) and strip unused dependencies.

## 5. Technical & On-Page SEO Automation

* **Activate skills:** `seo`, `seo-audit`, `seo-technical`, `seo-schema`, `seo-sitemap`, `site-architecture`.
* **Metadata & Crawlability:**
  * Configure dynamic `generateMetadata` per route: unique `<title>` (`50–60` chars), `<meta name="description">` (`140–160` chars), canonical URLs, Open Graph (`og:title`, `og:description`, `og:image`), and Twitter Cards.
  * Auto-generate `/sitemap.xml` (`app/sitemap.ts`) and `/robots.txt` (`app/robots.ts`) blocking private/admin routes.
  * Enforce clean, lowercase, hyphenated URL slugs and proper `301` redirects for changed paths.
* **Structured Data (JSON-LD):**
  * Inject valid `application/ld+json` Schema.org graphs on relevant pages (`Organization` / `LocalBusiness`, `WebSite`, `Article`, `FAQPage`, `BreadcrumbList`, or `Product`).
* **Content & Internal Linking:**
  * Require meaningful `alt` attributes on every informative `<img>` (`alt=""` for decorative images).
  * Build contextual internal links between pillar pages and sub-pages using descriptive anchor text (no `"click here"`).

## 6. Analytics & Post-Build Verification Gates

* **Activate skills:** `analytics`, `web-quality-audit`, `webapp-testing`, `verification-loop`.
* Before marking any web build task complete, run the following checks:
  1. **Type & Lint Gate:** `npm run typecheck && npm run lint` passes with zero errors (in Windows PowerShell 5.1, run `npm run typecheck; if ($?) { npm run lint }`).
  2. **Production Build Gate:** `npm run build` succeeds and confirms static/SSR rendering on public routes.
  3. **Lighthouse / Audit Gate:** Run headless Lighthouse CLI (`npx lighthouse <url> --only-categories=performance,accessibility,best-practices,seo`) targeting `≥ 90` across all four scores.
  4. **Telemetry Hooks:** Wire environment-ready hooks for **Google Analytics 4 (GA4)**, **Google Search Console** verification meta tag, and **Microsoft Clarity** (loaded asynchronously via `next/script` with `strategy="afterInteractive"`).

---

## Updating Installed Skills

To re-sync any skill from upstream GitHub repositories, check the source repo, branch, and path recorded in [`.agents/skills-manifest.json`](./.agents/skills-manifest.json) and re-copy only the reviewed skill directory into `.agents/skills/<skill-name>/`. Always review diffs in `SKILL.md` and any files under `scripts/` before running them.
