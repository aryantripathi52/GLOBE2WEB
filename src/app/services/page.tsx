import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesFlowingMenu } from "@/components/services-flowing-menu";
import { SITE_CONFIG } from "@/config/site";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Design, Next.js Dev & Technical SEO | GLOBE2WEB",
  description:
    "Explore GLOBE2WEB services: bespoke UI/UX design systems, full-stack Next.js engineering, Core Web Vitals optimization, technical SEO, and motion systems.",
  path: "/services",
});

export default function ServicesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...SITE_CONFIG.services.map((service) => ({
        "@type": "Service",
        name: service.title,
        description: service.summary,
        serviceType: service.title,
        url: absoluteUrl("/services"),
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.brand,
          url: absoluteUrl("/"),
        },
      })),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  };

  return (
    <div className="pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="agency-container pb-12">
        <p className="meta-mono mb-4 text-accent">Services & Capabilities</p>
        <h1 className="font-display-tight max-w-[16ch] text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold text-ink">
          Web design, code, speed, and SEO as one craft.
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted md:text-lg">
          Every discipline sits inside one senior squad — inspect our{" "}
          <Link
            href="/work"
            className="font-medium text-accent underline underline-offset-4"
          >
            shipped web platforms and case studies
          </Link>{" "}
          or check{" "}
          <Link
            href="/faq"
            className="font-medium text-accent underline underline-offset-4"
          >
            pricing and timeline answers
          </Link>
          .
        </p>
      </section>

      <ServicesFlowingMenu />

      <section className="agency-container py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.services.map((s) => (
            <article
              key={s.index}
              className="theme-surface rounded-[14px] border border-line bg-surface p-6"
            >
              <p className="meta-mono text-accent">{s.index}</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {s.summary}
              </p>
              <Link
                href={s.href}
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                <span>Inspect {s.title} example</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
