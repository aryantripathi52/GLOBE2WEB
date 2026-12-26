import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { OpenInquiryButton } from "@/components/inquiry-provider";

export function BentoSocialProof() {
  return (
    <section
      aria-labelledby="bento-heading"
      className="border-b border-line bg-surface py-24 md:py-32"
    >
      <div className="agency-container">
        <div className="mb-12">
          <p className="meta-mono mb-3 text-accent">Social Proof</p>
          <h2
            id="bento-heading"
            className="font-display-tight text-[clamp(2.25rem,4.5vw,4rem)] font-bold text-ink"
          >
            Engineered numbers. Real teams.
          </h2>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Large featured testimonial */}
          <figure className="theme-surface flex flex-col justify-between rounded-[16px] border border-line bg-bg p-7 md:col-span-7 md:p-10">
            <blockquote className="font-display text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-ink md:text-3xl">
              &ldquo;{SITE_CONFIG.bento.featuredQuote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-t border-line pt-5">
              <p className="text-sm font-semibold text-ink">
                {SITE_CONFIG.bento.featuredQuote.author}
              </p>
              <p className="text-xs text-ink-muted">
                {SITE_CONFIG.bento.featuredQuote.role}
              </p>
            </figcaption>
          </figure>

          {/* 4 Impact metrics block */}
          <div className="grid grid-cols-2 gap-4 md:col-span-5">
            {SITE_CONFIG.bento.stats.map((stat) => (
              <div
                key={stat.label}
                className="theme-surface flex flex-col justify-between rounded-[16px] border border-line bg-bg p-6"
              >
                <p className="font-display-tight text-[clamp(2rem,3.6vw,3.25rem)] font-bold text-accent tabular">
                  {stat.value}
                </p>
                <p className="meta-mono mt-4 text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Live Availability Card */}
          <div className="flex flex-col justify-between rounded-[16px] bg-accent p-7 text-accent-ink md:col-span-4 md:p-8">
            <div>
              <p className="meta-mono flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-ink" aria-hidden="true" />
                <span>{SITE_CONFIG.availability.status}</span>
              </p>
              <p className="mt-4 font-display text-2xl font-bold leading-tight">
                {SITE_CONFIG.availability.slots}
              </p>
              <p className="mt-2 text-sm opacity-90">
                {SITE_CONFIG.availability.responseTime} directly from senior partners.
              </p>
            </div>
            <OpenInquiryButton className="pressable mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 whitespace-nowrap rounded-[6px] bg-accent-ink px-4 text-sm font-semibold text-accent hover:opacity-90">
              <span>Reserve a call</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </OpenInquiryButton>
          </div>

          {/* Secondary Quote */}
          <figure className="theme-surface flex flex-col justify-between rounded-[16px] border border-line bg-bg p-7 md:col-span-4">
            <blockquote className="text-base leading-relaxed text-ink">
              &ldquo;{SITE_CONFIG.bento.secondaryQuote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6">
              <p className="text-sm font-semibold text-ink">
                {SITE_CONFIG.bento.secondaryQuote.author}
              </p>
              <p className="text-xs text-ink-muted">
                {SITE_CONFIG.bento.secondaryQuote.role}
              </p>
            </figcaption>
          </figure>

          {/* Tech Stack Badges */}
          <div className="theme-surface rounded-[16px] border border-line bg-bg p-7 md:col-span-4">
            <p className="meta-mono mb-4 text-ink-subtle">Core Stack</p>
            <div className="flex flex-wrap gap-2">
              {SITE_CONFIG.bento.stack.map((tech) => (
                <span
                  key={tech}
                  className="meta-mono rounded-[6px] border border-line bg-surface px-2.5 py-1.5 text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
