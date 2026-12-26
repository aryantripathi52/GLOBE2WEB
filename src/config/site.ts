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
  architecture: readonly string[];
  designSystem: string;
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
  brand: "GLOBE2WEB",
  legalName: "Globe2Web Studio",
  tagline: "Speed, accuracy, personalization, and conversion — engineered as one.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://globe2web.studio",
  email: "hello@globe2web.studio",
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
    { label: "X / Twitter", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ],
  seo: {
    title: "GLOBE2WEB — Flagship Creative Web & Digital Agency",
    description:
      "Bespoke Next.js web platforms, UI/UX design systems, e-commerce storefronts, and Core Web Vitals engineering built for speed, accuracy, personalization, and conversion.",
    ogImage: "/images/goadcy-og-preview.jpg",
  },
  hero: {
    eyebrow: "Creative Web & Digital Engineering",
    headlineLines: ["GLOBE2WEB", "Websites built for", "speed & conversion."],
    subcopy:
      "We design and engineer flagship digital products combining sub-second accuracy, tailored personalization, and unmistakable craft.",
    primaryCta: { label: "Start a Project", href: "#contact" },
    secondaryCta: { label: "Explore Work", href: "#work" },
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
        "Institutional treasury web platform rebuilt on Next.js App Router, doubling qualified CFO demos in six weeks.",
      image: "/images/work-meridian.jpg",
      imageAlt: "Minimalist desktop display showing the Meridian Treasury web interface on pale limestone",
      width: 1600,
      height: 1000,
      tags: ["Next.js 15", "Design System", "SSR"],
      metric: "2.1× Enterprise Pipeline",
      challenge:
        "Meridian operated a slow multi-domain legacy site averaging 6.4s load times, burying clear product outcomes from institutional buyers.",
      architecture: [
        "Unified six regional properties into a static-first Next.js 15 App Router monorepo",
        "Eliminated client request waterfalls using streaming React Server Components",
        "Wired structured JSON-LD Organization, Product, and Breadcrumb schemas",
        "Shipped automated edge AVIF image delivery under 1.0s global LCP",
      ],
      designSystem:
        "Precision typographic token hierarchy built for instant scannability, tabular financial figures, and full WCAG AA contrast in light and dark modes.",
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
      architecture: [
        "Built progressive image preloading and optimistic cart state with zero layout shift",
        "Paired editorial product storytelling directly with one-tap Apple Pay checkout",
        "Integrated personalized strap & dial configurator inside an isolated client leaf",
      ],
      designSystem:
        "Dark gallery obsidian balanced with warm bone ink and amber accent cues highlighting limited-edition availability.",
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
      architecture: [
        "Architected 3-tier semantic CSS tokens mapped 1-to-1 with Figma variables",
        "Built 38 keyboard-accessible React primitives with strict TypeScript props",
        "Documented responsive breakpoint rules and light/dark parity checks in CI",
      ],
      designSystem:
        "Swiss-inspired modular grids punctuated by tactile elevation and crisp 1px structural hairlines.",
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
      architecture: [
        "Synced Lenis smooth scroll with GSAP ScrollTrigger pinned narratives",
        "Added graceful prefers-reduced-motion fallbacks preserving full readability",
        "Lazy-loaded visual distortion effects strictly on hover-capable viewports",
      ],
      designSystem:
        "Sculptural optical minimalism pairing wide negative space with fluid compositor-only transforms.",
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
      architecture: [
        "Engineered a personalized 3-question routine builder mapping directly to bundles",
        "Reduced checkout steps from five screens to two validated steps",
        "Aligned landing page photography directly to top-performing social creative",
      ],
      designSystem:
        "Rich botanical obsidian aesthetic highlighted with warm copper accents for bundle savings and ritual badges.",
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
      architecture: [
        "Eliminated crawl loops and deployed dynamic sitemap.ts + robots.ts",
        "Shipped JSON-LD graphs and localized semantic heading hierarchies",
        "Cut main-thread blocking script execution by 72% across 80+ landing pages",
      ],
      designSystem:
        "Structured editorial templates tuned for rapid scanning, clean internal linking, and immediate lead capture.",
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
      title: "Web Design & UI/UX",
      accentTag: "Figma · Editorial · Conversion",
      marqueeImage: "/images/work-kestrel.jpg",
      summary: "Bespoke interfaces, design systems, and conversion journeys built to feel unmistakably yours.",
      href: "/work/kestrel-ui-system",
    },
    {
      index: "02",
      title: "Full-Stack Development",
      accentTag: "Next.js · React · TypeScript",
      marqueeImage: "/images/work-meridian.jpg",
      summary: "Resilient App Router builds, clean APIs, headless CMS setups, and seamless third-party integrations.",
      href: "/work/meridian-treasury-platform",
    },
    {
      index: "03",
      title: "Speed & Core Web Vitals",
      accentTag: "99+ Score · < 1.2s LCP · Zero CLS",
      marqueeImage: "/images/goadcy-promo-watch.jpg",
      summary: "Sub-second engineering eliminating bundle bloat, layout shifts, and sluggish mobile rendering.",
      href: "/work/volta-commerce-flagship",
    },
    {
      index: "04",
      title: "Technical SEO & Growth",
      accentTag: "Schema · Sitemaps · Ranking Hubs",
      marqueeImage: "/images/goadcy-og-preview.jpg",
      summary: "Semantic HTML architecture, structured data graphs, and high-intent pages built to compound traffic.",
      href: "/work/northline-seo-architecture",
    },
    {
      index: "05",
      title: "Brand & Motion Systems",
      accentTag: "WebGL · GSAP · Interactive Craft",
      marqueeImage: "/images/work-solaris.jpg",
      summary: "Cohesive visual identities, fluid Lenis/GSAP scroll choreography, and tactile WebGL hero moments.",
      href: "/work/solaris-audio-experience",
    },
  ] satisfies readonly ServiceRow[],
  about: {
    eyebrow: "About GLOBE2WEB",
    pinnedHeadline: "Built like a product studio. Tuned like a growth team.",
    milestones: [
      {
        index: "01",
        title: "Speed as a brand signature",
        copy: "Visitors decide whether they trust your company inside the first second. Every GLOBE2WEB build ships with strict Lighthouse budgets, AVIF media pipelines, and zero decorative bloat.",
      },
      {
        index: "02",
        title: "Accuracy & structural clarity",
        copy: "From clean semantic landmarks and WCAG AA contrast in both light and dark modes to Zod-validated forms and strict TypeScript, nothing ships half-wired.",
      },
      {
        index: "03",
        title: "Personalization without templates",
        copy: "No recycled SaaS card walls or off-the-shelf themes. Every shader, typography scale, ripple interaction, and content block is tuned directly to your product and audience.",
      },
      {
        index: "04",
        title: "Conversion built into the grid",
        copy: "Motion draws the eye; clarity closes the deal. We architect flat navigation, grounded proof, and frictionless inquiry flows so your flagship earns measurable revenue.",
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
      text: "GLOBE2WEB nailed the rare balance: tactile, unforgettable design craft on the surface and spotless 99+ Lighthouse engineering underneath. Demo bookings doubled inside a month.",
      author: "Elena Lindholm",
      role: "Chief Product Officer, Meridian Financial",
    },
    secondaryQuote: {
      text: "Zero template feel, lightning-fast mobile checkout, and our smoothest engineering handoff to date.",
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
      question: "How does GLOBE2WEB price flagship website projects?",
      answer:
        "Focused landing page and speed sprints start around $8k–$15k. Full custom multi-page Next.js platforms with bespoke motion, design systems, and technical SEO typically range from $22k–$65k based on scope and integrations.",
    },
    {
      id: "timeline",
      question: "What is a typical timeline from kickoff to launch?",
      answer:
        "Sprint builds ship in 3–4 weeks. Complete flagship agencies, SaaS marketing sites, and e-commerce builds generally launch within 6–10 weeks with weekly live staging previews.",
    },
    {
      id: "redesigns",
      question: "Can you redesign our existing site without losing SEO rankings?",
      answer:
        "Yes. We map every legacy URL, implement exact 301 redirects, preserve or improve semantic heading structures, and upgrade Core Web Vitals and Schema.org graphs prior to switching DNS.",
    },
    {
      id: "seo",
      question: "Is technical SEO and performance optimization included?",
      answer:
        "Every build includes dynamic generateMetadata, Open Graph social cards, sitemap.ts, robots.ts, Organization/WebSite JSON-LD, AVIF image optimization, and verification checks targeting 90+ across all Lighthouse categories.",
    },
    {
      id: "support",
      question: "Do you offer post-launch support and iteration retainers?",
      answer:
        "Yes. Most partners continue on a flexible monthly retainer covering new landing pages, A/B conversion tests, dependency updates, performance monitoring, and ongoing creative polish.",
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
