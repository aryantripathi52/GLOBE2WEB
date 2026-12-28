export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  client: string;
  category: "Web Platforms" | "UI/UX Systems" | "E-Commerce" | "SEO & Performance";
  year: string;
  summary: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  tags: readonly string[];
  metric: string;
  challenge: string;
  glow: string;
  code: readonly string[];
  tokens: readonly { label: string; value: string; hex: string }[];
  results: readonly { value: string; label: string }[];
}

export interface ServiceRow {
  index: string;
  title: string;
  accentTag: string;
  marqueeImage: string;
  summary: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Glode2Web",
  brand: "Glode2Web",
  legalName: "Glode2Web Studio",
  tagline: "Glow. Code. Web.",
  meaning: "Glow + Code → Web",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.glode2web.xyz",
  email: "hello@glode2web.xyz",
  instagram: "@glode2web",
  instagramUrl: "https://instagram.com/glode2web",
  logo: "/images/glode2web-logo.jpg",
  availability: {
    status: "Available for Q1 2027",
    slots: "2 flagship build slots open",
    responseTime: "Replies under 24h",
  },
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com/glode2web" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ],
  seo: {
    title: "Glode2Web — Glow + Code Web Design & Engineering Studio",
    description:
      "Glode2Web blends radiant UI/UX design (Glow), clean Next.js engineering (Code), and high-speed technical SEO to launch websites built to convert.",
    ogImage: "/opengraph-image",
  },
  hero: {
    eyebrow: "Glow + Code → Web",
    headlineLines: ["Radiant design.", "Clean code.", "Built to convert."],
    subcopy:
      "Glode2Web merges editorial UI/UX (glow), strict Next.js engineering (code), and high-speed SEO to launch flagship websites that win buyers.",
    primaryCta: { label: "Start a Project", href: "#contact" },
    secondaryCta: { label: "View Work", href: "#work" },
  },
  projects: [
    {
      slug: "meridian-treasury-platform",
      index: "01",
      title: "Meridian Treasury",
      client: "Meridian Financial",
      category: "Web Platforms",
      year: "2026",
      summary:
        "Institutional treasury platform rebuilt on Next.js App Router, doubling qualified CFO demos in six weeks.",
      image: "/images/work-meridian.jpg",
      imageAlt: "Minimalist desktop display showing the Meridian Treasury web interface on pale limestone",
      width: 1600,
      height: 1000,
      tags: ["Next.js 15", "Design System", "SSR"],
      metric: "2.1× Enterprise Pipeline",
      challenge:
        "Meridian operated a slow multi-domain legacy site averaging 6.4s load times, burying clear product outcomes from institutional buyers.",
      glow: "Designed a razor-clear typographic token system with tabular financial numerals, calm editorial hierarchy, and WCAG AA contrast across both dark and warm-paper light modes.",
      code: [
        "Unified six regional properties into a static-first Next.js 15 App Router monorepo",
        "Eliminated client request waterfalls using streaming React Server Components",
        "Wired structured JSON-LD Organization, Product, and Breadcrumb schemas",
        "Shipped automated edge AVIF image delivery under 1.0s global LCP",
      ],
      tokens: [
        { label: "Obsidian", value: "#0b0d10", hex: "#0b0d10" },
        { label: "Surface", value: "#14171c", hex: "#14171c" },
        { label: "Paper", value: "#f7f5f0", hex: "#f7f5f0" },
        { label: "Amber", value: "#e8985a", hex: "#e8985a" },
      ],
      results: [
        { value: "2.1×", label: "Enterprise Pipeline" },
        { value: "0.9s", label: "Mobile 4G LCP" },
        { value: "100", label: "Lighthouse SEO" },
        { value: "-64%", label: "JavaScript Payload" },
      ],
    },
    {
      slug: "volta-commerce-flagship",
      index: "02",
      title: "Volta Timepieces",
      client: "Volta Watches",
      category: "E-Commerce",
      year: "2026",
      summary:
        "High-contrast luxury timepiece storefront pairing cinema launch visuals with instant mobile checkout.",
      image: "/images/goadcy-promo-watch.jpg",
      imageAlt: "Matte-black mechanical chronograph suspended over dark obsidian stone with warm amber rim lighting",
      width: 1600,
      height: 1000,
      tags: ["E-Commerce", "Motion", "CRO"],
      metric: "3.9× Launch ROAS",
      challenge:
        "High-intent watch collectors abandoned mobile product pages when uncompressed hero galleries stalled on cellular connections.",
      glow: "Art-directed a deep obsidian gallery aesthetic balanced by warm bone ink and coral/amber stock signals guiding attention straight to limited-edition checkout.",
      code: [
        "Built progressive image preloading and optimistic cart state with zero layout shift",
        "Paired editorial product storytelling directly with one-tap Apple Pay checkout",
        "Integrated personalized strap and dial configurator inside an isolated client leaf",
      ],
      tokens: [
        { label: "BG", value: "#0b0d10", hex: "#0b0d10" },
        { label: "Ink", value: "#f5f0e8", hex: "#f5f0e8" },
        { label: "Card", value: "#14171c", hex: "#14171c" },
        { label: "Accent", value: "#e8985a", hex: "#e8985a" },
      ],
      results: [
        { value: "3.9×", label: "Launch Week ROAS" },
        { value: "+48%", label: "Mobile Conversion" },
        { value: "0.00", label: "Layout Shift (CLS)" },
        { value: "99", label: "Performance Score" },
      ],
    },
    {
      slug: "kestrel-ui-system",
      index: "03",
      title: "Kestrel Design System",
      client: "Kestrel Labs",
      category: "UI/UX Systems",
      year: "2026",
      summary:
        "Multi-brand Figma token system and accessible React component library unifying product and marketing surfaces.",
      image: "/images/work-kestrel.jpg",
      imageAlt: "Overhead flatlay of Kestrel brand identity stationery, embossed folder, and matte black card case",
      width: 1200,
      height: 900,
      tags: ["Figma Tokens", "React UI", "WCAG AA"],
      metric: "3× Faster Shipping",
      challenge:
        "Four product squads maintained incompatible button styles, spacing rules, and contrast failures across marketing and app UI.",
      glow: "Crafted a Swiss-inspired modular grid system with tactile surface hierarchy, sharp 1px hairlines, and crisp light/dark token parity across all touchpoints.",
      code: [
        "Architected 3-tier semantic CSS tokens mapped 1-to-1 with Figma variables",
        "Built 38 keyboard-accessible React primitives with strict TypeScript props",
        "Documented responsive breakpoint rules and light/dark parity checks in CI",
      ],
      tokens: [
        { label: "Paper", value: "#f7f5f0", hex: "#f7f5f0" },
        { label: "Carbon", value: "#111317", hex: "#111317" },
        { label: "Copper", value: "#c96b2b", hex: "#c96b2b" },
        { label: "White", value: "#ffffff", hex: "#ffffff" },
      ],
      results: [
        { value: "3×", label: "UI Delivery Speed" },
        { value: "100", label: "Accessibility Score" },
        { value: "38", label: "Core Primitives" },
        { value: "-52%", label: "CSS Bundle Weight" },
      ],
    },
    {
      slug: "solaris-audio-experience",
      index: "04",
      title: "Solaris Audio",
      client: "Solaris Acoustics",
      category: "Web Platforms",
      year: "2026",
      summary:
        "Scroll-choreographed flagship site translating reference monitor engineering into crisp interactive storytelling.",
      image: "/images/work-solaris.jpg",
      imageAlt: "Sculptural suspended titanium rings and frosted glass blocks with subtle amber refraction",
      width: 1200,
      height: 900,
      tags: ["GSAP", "WebGL", "Editorial"],
      metric: "+184% Demo Bookings",
      challenge:
        "Acoustic precision feels abstract on flat template pages; Solaris wanted memorable motion without sacrificing 60fps mobile scroll.",
      glow: "Balanced optical frosted minimalism with expansive negative space and choreographed compositor-only hover and scroll motion cues.",
      code: [
        "Synced Lenis smooth scroll with GSAP ScrollTrigger pinned narratives",
        "Added graceful prefers-reduced-motion fallbacks preserving full readability",
        "Lazy-loaded visual distortion effects strictly on hover-capable viewports",
      ],
      tokens: [
        { label: "BG", value: "#0b0d10", hex: "#0b0d10" },
        { label: "Surface", value: "#14171c", hex: "#14171c" },
        { label: "Warm", value: "#f5f0e8", hex: "#f5f0e8" },
        { label: "Signal", value: "#e8985a", hex: "#e8985a" },
      ],
      results: [
        { value: "+184%", label: "Showroom Bookings" },
        { value: "60fps", label: "Scroll Lock" },
        { value: "1.1s", label: "Largest Paint" },
        { value: "4.9/5", label: "Buyer Clarity Score" },
      ],
    },
    {
      slug: "solene-growth-storefront",
      index: "05",
      title: "Solène Botanicals",
      client: "Solène Skin",
      category: "E-Commerce",
      year: "2026",
      summary:
        "Editorial skincare flagship linking paid social storytelling directly to high-AOV routine bundles.",
      image: "/images/goadcy-ig-skincare.jpg",
      imageAlt: "Dark amber glass skincare bottles on carved basalt stone lit by warm copper caustic light",
      width: 1200,
      height: 1500,
      tags: ["E-Commerce", "Personalization", "CRO"],
      metric: "+260% Save-to-Cart",
      challenge:
        "Generic product grids failed to guide first-time skincare shoppers toward the right multi-step routine.",
      glow: "Paired warm botanical obsidian photography with clear ritual storytelling and copper savings accents emphasizing curated routine bundles.",
      code: [
        "Engineered a personalized 3-question routine builder mapping directly to bundles",
        "Reduced checkout steps from five screens to two validated steps",
        "Aligned landing page photography directly to top-performing social creative",
      ],
      tokens: [
        { label: "Basalt", value: "#0b0d10", hex: "#0b0d10" },
        { label: "Copper", value: "#c96b2b", hex: "#c96b2b" },
        { label: "Bone", value: "#f5f0e8", hex: "#f5f0e8" },
        { label: "Slate", value: "#14171c", hex: "#14171c" },
      ],
      results: [
        { value: "+260%", label: "Save-to-Cart Lift" },
        { value: "+34%", label: "Average Order Value" },
        { value: "98", label: "Lighthouse Mobile" },
        { value: "4.4×", label: "Paid Social ROAS" },
      ],
    },
    {
      slug: "northline-seo-architecture",
      index: "06",
      title: "Northline Organic Hub",
      client: "Northline Logistics",
      category: "SEO & Performance",
      year: "2025",
      summary:
        "Technical SEO overhaul, Core Web Vitals remediation, and scalable service architecture tripling inbound leads.",
      image: "/images/goadcy-og-preview.jpg",
      imageAlt: "Architectural curved obsidian ribbons illuminated softly along the crest by warm amber light",
      width: 1600,
      height: 1000,
      tags: ["Technical SEO", "Core Web Vitals", "Schema"],
      metric: "3.4× Organic Traffic",
      challenge:
        "Duplicate URL templates, bloated scripts, and missing structured data kept Northline invisible on high-intent commercial queries.",
      glow: "Structured calm editorial landing templates tuned for rapid executive scanning, clear internal linking paths, and immediate lead capture.",
      code: [
        "Eliminated crawl loops and deployed dynamic sitemap.ts and robots.ts",
        "Shipped JSON-LD graphs and localized semantic heading hierarchies",
        "Cut main-thread blocking script execution by 72% across 80+ landing pages",
      ],
      tokens: [
        { label: "Night", value: "#0b0d10", hex: "#0b0d10" },
        { label: "Card", value: "#14171c", hex: "#14171c" },
        { label: "Amber", value: "#e8985a", hex: "#e8985a" },
        { label: "Light", value: "#f7f5f0", hex: "#f7f5f0" },
      ],
      results: [
        { value: "3.4×", label: "Organic Traffic" },
        { value: "100", label: "SEO Score" },
        { value: "28", label: "Top-3 Keywords" },
        { value: "+190%", label: "Inbound SQLs" },
      ],
    },
  ] satisfies readonly ProjectItem[],
  services: [
    {
      index: "01",
      title: "UI/UX & Brand Glow",
      accentTag: "Figma · Editorial · Conversion",
      marqueeImage: "/images/work-kestrel.jpg",
      summary:
        "Radiant interfaces, bespoke visual identities, and scalable design systems tuned to earn trust immediately.",
      href: "/work/kestrel-ui-system",
    },
    {
      index: "02",
      title: "Full-Stack Web Engineering",
      accentTag: "Next.js · React · TypeScript",
      marqueeImage: "/images/work-meridian.jpg",
      summary:
        "Clean App Router architecture, strict TypeScript APIs, CMS pipelines, and effortless interactive builds.",
      href: "/work/meridian-treasury-platform",
    },
    {
      index: "03",
      title: "Speed & Core Web Vitals",
      accentTag: "99+ Score · < 1.2s LCP · Zero CLS",
      marqueeImage: "/images/goadcy-promo-watch.jpg",
      summary:
        "Sub-second engineering eliminating bundle bloat, layout shifts, and sluggish mobile rendering.",
      href: "/work/volta-commerce-flagship",
    },
    {
      index: "04",
      title: "Technical SEO & Growth",
      accentTag: "Schema · Sitemaps · Ranking Hubs",
      marqueeImage: "/images/goadcy-og-preview.jpg",
      summary:
        "Semantic HTML hierarchies, structured data graphs, and high-intent pages built to compound organic traffic.",
      href: "/work/northline-seo-architecture",
    },
    {
      index: "05",
      title: "Ongoing Maintenance & Retainers",
      accentTag: "Sprints · Audits · Priority Care",
      marqueeImage: "/images/work-solaris.jpg",
      summary:
        "Dedicated post-launch care covering landing page drops, conversion tests, dependency patches, and speed checks.",
      href: "/work/solaris-audio-experience",
    },
  ] satisfies readonly ServiceRow[],
  about: {
    eyebrow: "Glow + Code → Web",
    pinnedHeadline: "Why Glode2Web — Glow + Code",
    milestones: [
      {
        index: "01",
        title: "Glow: design that commands attention",
        copy: "Visitors decide whether they trust your brand in less than a second. We craft luminous typography, balanced negative space, and tactile WebGL/ripple moments that never feel templated.",
      },
      {
        index: "02",
        title: "Code: engineering built to outlast trends",
        copy: "From clean Server Components and strict TypeScript to Zod-validated inquiry routes and accessible keyboard flows, every line under the surface matches the craft on top.",
      },
      {
        index: "03",
        title: "Speed & Core Web Vitals by default",
        copy: "Heavy animations should never stall a phone. We isolate client interactivity, ship AVIF media via next/image, and keep motion GPU-accelerated with reduced-motion parity.",
      },
      {
        index: "04",
        title: "Built to rank and convert from day one",
        copy: "Every Glode2Web launch includes clean canonical URLs, JSON-LD structured data, dynamic sitemaps, and clear conversion paths — turning organic discovery into booked pipeline.",
      },
    ],
  },
  bento: {
    stats: [
      { value: "99+", label: "Lighthouse Avg" },
      { value: "< 1.2s", label: "Median LCP" },
      { value: "24+", label: "Flagship Launches" },
      { value: "4.9/5", label: "Client Rating" },
    ],
    featuredQuote: {
      text: "Glode2Web nails the rare balance: radiant, unforgettable design craft on the surface and spotless 99+ Lighthouse code underneath. Demo bookings doubled inside a month.",
      author: "Elena Lindholm",
      role: "Chief Product Officer, Meridian Financial",
    },
    secondaryQuote: {
      text: "Zero template feel, instant mobile checkout, and our smoothest engineering handoff to date.",
      author: "Daniel Kowalski",
      role: "Co-Founder, Volta Watches",
    },
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "GSAP",
      "Lenis",
      "WebGL / GLSL",
      "Framer Motion",
      "Supabase",
      "Schema.org",
    ],
  },
  faq: [
    {
      id: "pricing",
      question: "How does Glode2Web price flagship website projects?",
      answer:
        "Focused landing page and speed sprints start around $8k–$15k. Custom multi-page Next.js platforms with bespoke UI/UX glow, WebGL/GSAP motion, and technical SEO typically range from $22k–$65k based on scope.",
    },
    {
      id: "timeline",
      question: "What is a typical timeline from kickoff to launch?",
      answer:
        "Sprint builds ship in 3–4 weeks. Complete flagship agencies, SaaS platforms, and e-commerce builds generally launch within 6–10 weeks with weekly live staging previews.",
    },
    {
      id: "redesigns",
      question: "Can you redesign our existing site without losing SEO rankings?",
      answer:
        "Yes. We map every legacy URL, implement exact 301 redirects, preserve or strengthen semantic heading hierarchies, and upgrade Core Web Vitals and Schema.org graphs before DNS cutover.",
    },
    {
      id: "seo",
      question: "Is technical SEO and performance optimization included?",
      answer:
        "Every build ships with unique per-route metadata, 1200×630 Open Graph preview images, sitemap.ts, robots.ts, Organization/WebSite/FAQPage JSON-LD, AVIF images, and checks targeting 90+ across all Lighthouse scores.",
    },
    {
      id: "support",
      question: "Do you offer post-launch care and ongoing retainers?",
      answer:
        "Yes. Most clients continue on a flexible monthly retainer covering new landing pages, conversion tests, dependency updates, uptime and Core Web Vitals monitoring, and continuous UI polish.",
    },
  ] satisfies readonly FaqItem[],
} as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return SITE_CONFIG.projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): ProjectItem {
  const idx = SITE_CONFIG.projects.findIndex((p) => p.slug === slug);
  return SITE_CONFIG.projects[(idx + 1) % SITE_CONFIG.projects.length]!;
}
