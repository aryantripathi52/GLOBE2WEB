import type { Metadata } from "next";
import { HeroWebGL } from "@/components/hero-webgl";
import { WorkRippleGrid } from "@/components/work-ripple-grid";
import { ServicesFlowingMenu } from "@/components/services-flowing-menu";
import { AboutPinned } from "@/components/about-pinned";
import { BentoSocialProof } from "@/components/bento-social-proof";
import { FaqAccordion } from "@/components/faq-accordion";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Glode2Web — Glow + Code Web Design & Engineering Studio",
  description:
    "Glode2Web blends radiant UI/UX design (Glow), clean Next.js engineering (Code), and high-speed technical SEO to launch websites built to convert.",
  path: "/",
});

export default function HomePage() {
  const faqSchema = buildFaqSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroWebGL />
      <WorkRippleGrid />
      <ServicesFlowingMenu />
      <AboutPinned />
      <BentoSocialProof />
      <FaqAccordion />
    </>
  );
}
