# Glode2Web — *Glow + Code → Web.*

A bespoke, high-performance creative web and digital agency website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v4**, **Lenis**, **GSAP ScrollTrigger**, **Framer Motion**, and **raw WebGL**.

---

## Features

- **WebGL Wave Shader Hero (`100svh`):** Custom GLSL fragment shader reacting to pointer movement and smoothly transitioning uniforms between dark and light themes, with a static CSS gradient fallback for non-WebGL browsers and `prefers-reduced-motion`.
- **Light / Dark Theme System:** Class-based toggle powered by `next-themes`:
  - **Dark (default):** `#0b0d10` background · `#14171c` surface · `#f5f0e8` ink · `#e8985a` coral/amber accent
  - **Light:** `#f7f5f0` warm paper · `#ffffff` surface · `#111317` ink · `#c96b2b` accent
- **Smooth Scroll Choreography:** **Lenis** smooth scrolling synced directly with **GSAP + ScrollTrigger** (properly cleaned up on unmount and disabled when `prefers-reduced-motion` is active).
- **Water-Ripple Project Cards:** Interactive SVG `<feTurbulence>` + `<feDisplacementMap>` pointer-velocity ripple distortion on hover linking to statically generated `/work/[slug]` case studies.
- **Flowing Services Menu:** Full-width `1px` hairline rows that slide in an infinite marquee + image strip reveal on hover.
- **Pinned About Narrative:** Desktop GSAP `ScrollTrigger` pinning keeping the editorial headline anchored while capability milestones scroll beside it.
- **Bento Social Proof:** Asymmetrical grid combining testimonials, impact metrics (`99+ Lighthouse Avg`, `< 1.2s LCP`, `24+ Launches`, `4.9/5 Client Rating`), tech stack badges, and a live availability card.
- **Accessible FAQ Accordion:** Smooth CSS `grid-template-rows` height animation with `aria-expanded` and keyboard navigation (`ArrowUp`, `ArrowDown`, `Home`, `End`).
- **Sticky Curtain-Reveal Footer:** `z-0` footer revealed underneath the `z-10` scrollable main container with oversized CTA, one-click copy email, sitemap links, socials, and back-to-top button.
- **Validated Inquiry Flow:** Slide-over inquiry drawer backed by `POST /api/inquiry` with **Zod** validation and in-memory rate limiting.
- **Technical & On-Page SEO:** Per-route `generateMetadata` (`50–60` char titles, `140–160` char descriptions), self-referencing HTTPS canonicals, static `1200×630` Open Graph & Twitter preview images (`opengraph-image.tsx` / `twitter-image.tsx`), `sitemap.ts`, `robots.ts`, `icon.svg`, `apple-icon.tsx`, and JSON-LD (`Organization`, `WebSite`, `FAQPage`, `Service`, `CollectionPage`, `CreativeWork`, `AboutPage`, `ContactPage`, `BreadcrumbList`).

---

## Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Flagship homepage (WebGL Hero → Ripple Work → Flowing Menu → Pinned About → Bento Proof → FAQ) |
| `/work` | Selected work index |
| `/work/[slug]` | 6 statically generated case studies (*Challenge → Architecture → Design System → Results*) |
| `/services` | Full services overview with `Service` schema |
| `/about` | Studio philosophy, pinned narrative & social proof |
| `/faq` | Dedicated FAQ page with `FAQPage` schema |
| `/contact` | Direct contact & project inquiry drawer trigger |
| `/api/inquiry` | Zod-validated `POST` inquiry endpoint |
| `/sitemap.xml` | Auto-generated XML sitemap |
| `/robots.txt` | Crawler rules & sitemap pointer |

---

## Getting Started

### Prerequisites
- Node.js `18.18+` (tested on Node `24.15.0`)
- npm `9+`

### Install & Run
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Scripts
| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Build production bundle and prerender all static/SSG routes |
| `npm run start` | Serve production build locally |

> **Tip (Next.js 15 on Windows):** If you run `npm run build` and then return to `npm run dev`, clear `.next` once first so production and dev manifests do not conflict:
> ```powershell
> Remove-Item -Recurse -Force .next
> npm run dev
> ```

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure optional production variables:

```env
NEXT_PUBLIC_SITE_URL=https://glode2web.xyz
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_GSC_VERIFICATION=
NEXT_PUBLIC_CLARITY_PROJECT_ID=
```

---

## Project Structure

```text
GLOBE2WEB/
├── AGENT_SKILLS.md            # Full-stack web & SEO engineering protocol
├── AGENTS.md                  # Always-on Antigravity workspace rules
├── .agents/skills/            # 31 curated GitHub agent skills
├── public/images/             # Art-directed project imagery
└── src/
    ├── config/site.ts         # Single source of truth for brand, copy, projects, services & FAQ
    ├── lib/
    │   ├── seo.ts             # HTTPS canonical, metadata, breadcrumb & FAQ schema helpers
    │   └── inquiry-schema.ts  # Zod validation schema for project inquiries
    ├── app/
    │   ├── layout.tsx         # Root layout, fonts, theme, Lenis/GSAP, Organization JSON-LD
    │   ├── globals.css        # Light/Dark CSS tokens, flowing marquee & accordion rules
    │   ├── page.tsx           # Flagship homepage
    │   ├── work/              # /work and /work/[slug]
    │   ├── services/          # /services
    │   ├── about/             # /about
    │   ├── faq/               # /faq
    │   ├── contact/           # /contact
    │   ├── api/inquiry/       # Validated POST endpoint
    │   ├── opengraph-image.tsx
    │   ├── twitter-image.tsx
    │   ├── icon.svg
    │   ├── apple-icon.tsx
    │   ├── sitemap.ts
    │   └── robots.ts
    └── components/
        ├── hero-webgl.tsx
        ├── work-ripple-grid.tsx
        ├── services-flowing-menu.tsx
        ├── about-pinned.tsx
        ├── bento-social-proof.tsx
        ├── faq-accordion.tsx
        ├── sticky-footer.tsx
        ├── site-header.tsx
        ├── theme-toggle.tsx
        ├── theme-provider.tsx
        ├── smooth-scroll-provider.tsx
        ├── inquiry-provider.tsx
        └── contact-drawer.tsx
```

Edit **`src/config/site.ts`** to update brand copy, navigation links, project case studies, services, testimonials, stats, FAQ items, and social links in one place.

---

## Rollback Snapshot

A full snapshot of the previous **Goadcy** site (`src/`, `public/`, config files) is stored locally in `.rollback/goadcy-snapshot/` (excluded from Git, ESLint, and TypeScript) so it can be restored if needed.

---

## Deployment

Deploy directly to **Vercel** (recommended for Next.js 15 App Router):
1. Push the repository to GitHub.
2. Import into Vercel and add your environment variables (`NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_CLARITY_PROJECT_ID`).
3. Verify your domain and submit `https://<your-domain>/sitemap.xml` in **Google Search Console**.

---

## Post-Launch SEO Checklist

- Verify the domain property in Google Search Console and submit `/sitemap.xml`.
- Request indexing for `/`, `/work`, `/services`, and flagship case studies.
- Monitor Core Web Vitals (CrUX), Page Indexing, and FAQ/Breadcrumb enhancements.
- Submit agency profiles to Clutch, DesignRush, Behance, Dribbble, and Awwwards.
- Add consensual `"Site by GLOBE2WEB"` footer credits on launched client sites and share case study teardowns on LinkedIn and X.
