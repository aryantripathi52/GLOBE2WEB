---
description: Full-Stack Web & SEO Engineering Protocol routing rule for GLOBE2WEB
---

# GLOBE2WEB Engineering Protocol

Follow [`AGENT_SKILLS.md`](./AGENT_SKILLS.md) on every web design, build, refactor, audit, or deployment task.

## Always-On Standards

1. **UI/UX & Design Systems:** Mobile-first (`375px` → `768px` → `1280px`), WCAG AA contrast (`≥ 4.5:1` body, `≥ 3:1` large/UI), `65ch–75ch` reading width, flat nav (`≤ 3` clicks), visible `:hover`/`:focus-visible`/`:disabled` states, `44×44px` minimum touch targets. Extract design tokens into Tailwind/CSS variables before coding pages.
2. **Frontend & Semantic HTML:** Next.js App Router, React, TypeScript strict mode, Tailwind CSS. Default to Server Components; keep `"use client"` on interactive leaves only. One `<h1>` per route with sequential `<h2>`/`<h3>`, semantic landmarks, `<label>` bindings on inputs, `aria-label` on icon-only buttons.
3. **Backend, Data & Security:** Validate inputs with Zod (TS) or Pydantic (FastAPI). Enable Supabase Postgres RLS on all user-facing tables. Never hardcode secrets; validate `.env` schemas at build time; enforce HTTPS, strict CORS, rate limiting, and sanitization.
4. **Core Web Vitals:** Targets `LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`. Use `next/image` with explicit dimensions (`priority` on hero, lazy below fold, AVIF/WebP), `next/font` with `display: swap`, and `next/dynamic` for heavy client libraries.
5. **Technical & On-Page SEO:** `generateMetadata` per route (`50–60` char title, `140–160` char description, canonical, OG, Twitter), `app/sitemap.ts`, `app/robots.ts`, clean hyphenated slugs, `301` redirects, JSON-LD Schema.org graphs, informative `alt` text (`alt=""` for decorative), descriptive internal links.
6. **Verification Gates (before finishing any build):**
   - Typecheck & lint pass with zero errors.
   - `npm run build` succeeds confirming static/SSR public routes.
   - Lighthouse targets `≥ 90` across Performance, Accessibility, Best Practices, and SEO.
   - GA4, Google Search Console meta tag, and Microsoft Clarity wired via env vars + `next/script` (`strategy="afterInteractive"`).

## Skill Loading Map (`.agents/skills/`)

Activate only the relevant skills for the current task (see full table in `AGENT_SKILLS.md`):
- **UI/UX:** `frontend-design`, `ui-ux-pro-max`, `design-system`, `impeccable`, `emil-design-eng`, `web-design-guidelines`, `accessibility`
- **Frontend:** `vercel-react-best-practices`, `vercel-composition-patterns`, `next-performance`, `next-bundle-optimizer`, `typescript-patterns`
- **Backend & Security:** `api-design`, `supabase-postgres-best-practices`, `prisma-patterns`, `fastapi-patterns`, `security-audit`, `web-perimeter-owasp-2025-audit`
- **Performance / CWV:** `core-web-vitals`, `performance`, `fix-layout-shift`
- **SEO:** `seo`, `seo-audit`, `seo-technical`, `seo-schema`, `seo-sitemap`, `site-architecture`
- **Analytics & QA:** `analytics`, `web-quality-audit`, `webapp-testing`, `verification-loop`
