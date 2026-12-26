import type { Metadata } from "next";
import { HeroWebGL } from "@/components/hero-webgl";
import { WorkRippleGrid } from "@/components/work-ripple-grid";
import { ServicesFlowingMenu } from "@/components/services-flowing-menu";
import { AboutPinned } from "@/components/about-pinned";
import { BentoSocialProof } from "@/components/bento-social-proof";
import { FaqAccordion } from "@/components/faq-accordion";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "GLOBE2WEB — Creative Web Design & Next.js Digital Agency",
  description:
    "GLOBE2WEB designs and builds fast Next.js web platforms, UI/UX design systems, e-commerce sites, and technical SEO engineered to convert enterprise buyers.",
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
