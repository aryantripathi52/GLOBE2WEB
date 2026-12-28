import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getNextProject, getProjectBySlug, SITE_CONFIG } from "@/config/site";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  getSiteUrl,
} from "@/lib/seo";
import { OpenInquiryButton } from "@/components/inquiry-provider";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SITE_CONFIG.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const rawTitle = `${project.title} — ${project.category} | ${SITE_CONFIG.brand}`;
  const title =
    rawTitle.length <= 60
      ? rawTitle
      : `${project.title} Case Study | ${SITE_CONFIG.brand}`;
  const fullDesc = `${project.summary} Achieved ${project.metric} with ${SITE_CONFIG.brand}.`;
  const fallbackDesc = `${project.summary} Built by ${SITE_CONFIG.brand}.`;
  const candidate =
    fullDesc.length <= 160
      ? fullDesc
      : fallbackDesc.length <= 160
        ? fallbackDesc
        : project.summary;
  const description =
    candidate.length <= 160
      ? candidate
      : `${candidate.slice(0, candidate.lastIndexOf(" ", 157)).trimEnd()}…`;

  return buildPageMetadata({
    title,
    description,
    path: `/work/${project.slug}`,
    type: "article",
    image: project.image,
    imageAlt: project.imageAlt,
    imageWidth: project.width,
    imageHeight: project.height,
  });
}

export default async function CaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${project.title} — ${project.client}`,
        description: project.summary,
        datePublished: `${project.year}-01-01`,
        url: absoluteUrl(`/work/${project.slug}`),
        image: absoluteUrl(project.image),
        creator: {
          "@id": `${getSiteUrl()}/#organization`,
        },
        inLanguage: "en-US",
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.title, path: `/work/${project.slug}` },
      ]),
    ],
  };

  return (
    <article className="pb-24 pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="agency-container">
        <Link
          href="/work"
          className="pressable mb-10 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-sm font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to all case studies</span>
        </Link>

        <div className="grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="meta-mono mb-4 text-accent">
              {project.index} · {project.category} · {project.year}
            </p>
            <h1 className="font-display-tight text-[clamp(2.75rem,6.5vw,5.75rem)] font-bold text-ink">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-muted">
              {project.summary}
            </p>
          </div>

          <dl className="theme-surface grid grid-cols-2 gap-4 rounded-[12px] border border-line bg-surface p-6 lg:col-span-4">
            <div>
              <dt className="meta-mono text-ink-subtle">Client</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">{project.client}</dd>
            </div>
            <div>
              <dt className="meta-mono text-ink-subtle">Impact</dt>
              <dd className="mt-1 text-sm font-semibold text-accent">{project.metric}</dd>
            </div>
            <div className="col-span-2">
              <dt className="meta-mono text-ink-subtle">Scope</dt>
              <dd className="mt-1 text-sm text-ink">{project.tags.join(" · ")}</dd>
            </div>
          </dl>
        </div>

        <div className="theme-surface overflow-hidden rounded-[16px] border border-line bg-surface p-3">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[8px] bg-bg">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={project.width}
              height={project.height}
              priority
              sizes="(max-width: 768px) 100vw, 94vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Results Row */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {project.results.map((r) => (
            <div
              key={r.label}
              className="theme-surface rounded-[12px] border border-line bg-surface p-6"
            >
              <p className="font-display-tight text-[clamp(2rem,4vw,3rem)] font-bold text-accent tabular">
                {r.value}
              </p>
              <p className="mt-2 text-sm text-ink-muted">{r.label}</p>
            </div>
          ))}
        </div>

        {/* Challenge → Glow (Design) → Code (Architecture) → Results */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="theme-surface rounded-[16px] border border-line bg-surface p-7 md:p-9">
            <p className="meta-mono mb-3 text-accent">01 / Challenge</p>
            <h2 className="font-display text-2xl font-bold text-ink">
              The problem to solve
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {project.challenge}
            </p>
          </section>

          <section className="theme-surface rounded-[16px] border border-line bg-surface p-7 md:p-9">
            <p className="meta-mono mb-3 text-accent">02 / Glow (Design)</p>
            <h2 className="font-display text-2xl font-bold text-ink">
              Visual direction &amp; UX
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {project.glow}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.tokens.map((t) => (
                <div key={t.label} className="rounded-[8px] border border-line bg-bg p-2.5">
                  <div
                    className="mb-2 h-10 w-full rounded-[4px] border border-line"
                    style={{ backgroundColor: t.hex }}
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold text-ink">{t.label}</p>
                  <p className="meta-mono text-[10px] text-ink-subtle">{t.value}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="theme-surface mt-6 rounded-[16px] border border-line bg-surface p-7 md:p-9">
          <p className="meta-mono mb-3 text-accent">03 / Code (Architecture)</p>
          <h2 className="font-display text-2xl font-bold text-ink">
            Engineering &amp; performance foundations
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {project.code.map((line) => (
              <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-accent text-accent-ink">
                  <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <OpenInquiryButton className="group pressable inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-[6px] bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90">
              <span>Glow + Code a similar build</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
            </OpenInquiryButton>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent"
            >
              Explore all Glode2Web services
            </Link>
          </div>
        </section>

        {/* Next Project */}
        <div className="mt-16 border-t border-line pt-12">
          <p className="meta-mono mb-4 text-ink-subtle">Next Case Study</p>
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-wrap items-center justify-between gap-4"
          >
            <span className="font-display-tight text-[clamp(2rem,5vw,4.25rem)] font-bold text-ink group-hover:text-accent">
              {next.title}
            </span>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] border border-line bg-surface text-ink group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
