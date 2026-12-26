import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkRippleGrid } from "@/components/work-ripple-grid";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Selected Work & Web Case Studies | GLOBE2WEB Studio",
  description:
    "Explore flagship Next.js web platforms, luxury e-commerce storefronts, design systems, and technical SEO launches engineered by GLOBE2WEB for real revenue.",
  path: "/work",
});

export default function WorkPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "GLOBE2WEB Selected Work",
        description:
          "Portfolio of Next.js web platforms, UI/UX systems, e-commerce storefronts, and SEO case studies.",
        url: absoluteUrl("/work"),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
      ]),
    ],
  };

  return (
    <div className="pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="agency-container pb-4">
        <p className="meta-mono mb-4 text-accent">Portfolio · 6 Launches</p>
        <h1 className="font-display-tight max-w-[16ch] text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold text-ink">
          Flagship work engineered to perform.
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted md:text-lg">
          Every project pairs editorial UI/UX craft with sub-second Next.js
          architecture and measurable conversion lift. Review our{" "}
          <Link
            href="/services"
            className="font-medium text-accent underline underline-offset-4"
          >
            web design, development, and SEO services
          </Link>{" "}
          to see how we build.
        </p>
      </section>

      <WorkRippleGrid />

      <section className="agency-container py-16">
        <Link
          href="/contact"
          className="pressable inline-flex min-h-[52px] items-center gap-2 whitespace-nowrap rounded-[6px] bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90"
        >
          <span>Discuss your upcoming build</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
