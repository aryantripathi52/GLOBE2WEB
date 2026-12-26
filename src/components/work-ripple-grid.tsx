"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, type ProjectItem } from "@/config/site";

function RippleCard({ project }: { project: ProjectItem }) {
  const filterId = `ripple-${project.slug}`;
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const animRef = useRef<number>(0);
  const scaleRef = useRef<number>(0);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const [hovered, setHovered] = useState(false);

  function animateRipple(target: number, freq: number) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.cancelAnimationFrame(animRef.current);
    const step = () => {
      scaleRef.current += (target - scaleRef.current) * 0.14;
      if (dispRef.current) {
        dispRef.current.setAttribute("scale", scaleRef.current.toFixed(2));
      }
      if (turbRef.current) {
        turbRef.current.setAttribute(
          "baseFrequency",
          `${freq.toFixed(4)} ${(freq * 1.4).toFixed(4)}`,
        );
      }
      if (Math.abs(target - scaleRef.current) > 0.25) {
        animRef.current = window.requestAnimationFrame(step);
      } else if (target === 0 && dispRef.current) {
        dispRef.current.setAttribute("scale", "0");
      }
    };
    animRef.current = window.requestAnimationFrame(step);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const prev = lastPosRef.current;
    const speed = prev
      ? Math.min(Math.hypot(e.clientX - prev.x, e.clientY - prev.y), 40)
      : 10;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    animateRipple(10 + speed * 0.9, 0.015 + speed * 0.0005);
  }

  return (
    <article className="group">
      {/* Per-card SVG water ripple displacement filter */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.015 0.022"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <Link
        href={`/work/${project.slug}`}
        className="theme-surface block overflow-hidden rounded-[16px] border border-line bg-surface p-3 hover:border-accent/60"
      >
        <div
          onPointerEnter={() => {
            setHovered(true);
            animateRipple(18, 0.018);
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            setHovered(false);
            lastPosRef.current = null;
            animateRipple(0, 0.015);
          }}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-bg"
        >
          <div
            style={{ filter: hovered ? `url(#${filterId})` : "none" }}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={project.width}
              height={project.height}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 48vw"
              className="h-full w-full object-cover"
            />
          </div>

          <span className="meta-mono absolute left-3 top-3 rounded-[4px] bg-bg/90 px-2.5 py-1.5 text-ink">
            {project.index} · {project.category}
          </span>
        </div>

        <div className="flex items-start justify-between gap-4 px-1 pb-2 pt-5">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-ink group-hover:text-accent">
                {project.title}
              </h3>
              <span className="meta-mono text-accent">{project.metric}</span>
            </div>
            <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-muted md:text-base">
              {project.summary}
            </p>
            <p className="meta-mono mt-3 text-ink-subtle">
              {project.tags.join(" · ")}
            </p>
          </div>

          <span
            className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-line bg-bg text-ink transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function WorkRippleGrid() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-line py-24 md:py-32"
    >
      <div className="agency-container">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="meta-mono mb-3 text-accent">Selected Work</p>
            <h2
              id="work-heading"
              className="font-display-tight text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-ink"
            >
              Ripple through the builds.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-ink-muted md:text-base">
            Hover any frame to distort it live with our pointer-velocity ripple
            filter, or open a full case study breakdown.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SITE_CONFIG.projects.map((project) => (
            <RippleCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
