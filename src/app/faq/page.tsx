import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQ — Pricing, Timelines, Redesigns & SEO | GLOBE2WEB",
  description:
    "Straight answers on GLOBE2WEB pricing, project timelines, SEO-safe redesign migrations, Core Web Vitals targets, and ongoing post-launch support options.",
  path: "/faq",
});

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildFaqSchema(),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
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
        <p className="meta-mono mb-4 text-accent">Answers & Process</p>
        <h1 className="font-display-tight max-w-[16ch] text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold text-ink">
          Frequently asked questions.
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted md:text-lg">
          Need a custom estimate beyond these questions?{" "}
          <Link
            href="/contact"
            className="font-medium text-accent underline underline-offset-4"
          >
            Send us your project scope
          </Link>{" "}
          for a response within 24 hours.
        </p>
      </section>

      <FaqAccordion />
    </div>
  );
}
