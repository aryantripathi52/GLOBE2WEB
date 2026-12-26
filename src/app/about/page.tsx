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
  title: "About Glode2Web — Why Glow + Code Builds Better Web",
  description:
    "Why Glode2Web unites radiant UI/UX design with clean Next.js engineering and technical SEO to deliver sub-second digital products that convert buyers.",
  path: "/about",
});

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "About Glode2Web",
        description:
          "Why Glode2Web pairs radiant UI/UX design (Glow) with clean Next.js engineering (Code) and technical SEO.",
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
