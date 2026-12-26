import type { Metadata } from "next";
import Link from "next/link";
import { AboutPinned } from "@/components/about-pinned";
import { BentoSocialProof } from "@/components/bento-social-proof";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About GLOBE2WEB — Product Studio & Growth Engineering",
  description:
    "Meet GLOBE2WEB, a senior web design and engineering studio combining sub-second speed, accessible design systems, and measurable conversion architecture.",
  path: "/about",
});

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "About GLOBE2WEB",
        description:
          "How GLOBE2WEB pairs creative web craft with sub-second Core Web Vitals and conversion architecture.",
        url: absoluteUrl("/about"),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };

  return (
    <div className="pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="agency-container pb-6">
        <p className="meta-mono mb-4 text-accent">Studio Philosophy</p>
        <h1 className="font-display-tight max-w-[16ch] text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold text-ink">
          Design craft meets sub-second engineering.
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted md:text-lg">
          We replace fragmented handoffs with a senior team focused on speed,
          accuracy, personalization, and conversion. Browse{" "}
          <Link
            href="/work"
            className="font-medium text-accent underline underline-offset-4"
          >
            our selected case studies
          </Link>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-medium text-accent underline underline-offset-4"
          >
            start a project conversation
          </Link>
          .
        </p>
      </section>

      <AboutPinned />
      <BentoSocialProof />
    </div>
  );
}
