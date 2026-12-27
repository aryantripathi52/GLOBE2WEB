import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { OpenInquiryButton } from "@/components/inquiry-provider";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Start a Project — Book a Discovery Call | Glode2Web",
  description:
    "Send your website brief to Glode2Web (hello@glode2web.xyz) for radiant UI/UX, clean Next.js code, speed tuning, or SEO. Senior partners reply in 24h.",
  path: "/contact",
});

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contact Glode2Web",
        url: absoluteUrl("/contact"),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };

  return (
    <div className="pb-24 pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="agency-container max-w-[74ch]">
        <p className="meta-mono mb-4 text-accent">
          {SITE_CONFIG.availability.status} · {SITE_CONFIG.availability.slots}
        </p>
        <h1 className="font-display-tight text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold text-ink">
          Let&apos;s plan your next flagship build.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-ink-muted md:text-lg">
          Reach our senior engineering and design partners directly at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-medium text-accent underline underline-offset-4"
          >
            {SITE_CONFIG.email}
          </a>{" "}
          or launch the quick inquiry drawer to share your target launch date
          and scope. Before booking, you can review{" "}
          <Link
            href="/work"
            className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
          >
            recent client launches
          </Link>{" "}
          and{" "}
          <Link
            href="/faq"
            className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
          >
            typical pricing & timelines
          </Link>
          .
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <OpenInquiryButton className="group pressable inline-flex min-h-[52px] items-center gap-2 whitespace-nowrap rounded-[6px] bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90">
            <span>Open Project Inquiry Drawer</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </OpenInquiryButton>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="pressable inline-flex min-h-[52px] items-center whitespace-nowrap rounded-[6px] border border-line-strong bg-surface px-6 text-sm font-medium text-ink hover:border-accent"
          >
            Email {SITE_CONFIG.email}
          </a>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable inline-flex min-h-[52px] items-center whitespace-nowrap rounded-[6px] border border-line-strong bg-surface px-6 text-sm font-medium text-ink hover:border-accent"
          >
            Instagram {SITE_CONFIG.instagram}
          </a>
        </div>
      </section>
    </div>
  );
}
