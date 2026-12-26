"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function ServicesFlowingMenu() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-line bg-surface py-24 md:py-32"
    >
      <div className="agency-container mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="meta-mono mb-3 text-accent">Capabilities</p>
          <h2
            id="services-heading"
            className="font-display-tight text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-ink"
          >
            Flowing service menu.
          </h2>
        </div>
        <p className="max-w-[40ch] text-sm leading-relaxed text-ink-muted md:text-base">
          Hover any discipline row to preview the live marquee strip and jump
          straight into a matching case study.
        </p>
      </div>

      {/* Full-width hairline-separated flowing menu rows */}
      <div className="border-t border-line">
        {SITE_CONFIG.services.map((service, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <Link
              key={service.index}
              href={service.href}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              className="relative block overflow-hidden border-b border-line"
            >
              {/* Static resting row */}
              <div className="agency-container flex min-h-[100px] items-center justify-between gap-4 py-8 md:min-h-[124px]">
                <div className="flex items-baseline gap-5 md:gap-10">
                  <span className="meta-mono text-accent">{service.index}</span>
                  <span className="font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
                    {service.title}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="meta-mono hidden text-ink-subtle lg:inline">
                    {service.accentTag}
                  </span>
                  <ArrowUpRight
                    className="h-6 w-6 shrink-0 text-ink"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Flowing infinite marquee + image strip revealed on hover */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 flex items-center bg-accent text-accent-ink transition-transform duration-300 ease-out ${
                  isHovered ? "translate-y-0" : "translate-y-full"
                }`}
              >
                <div className="flowing-marquee-track gap-8 pr-8">
                  {[0, 1, 2, 3].map((dup) => (
                    <div key={dup} className="flex items-center gap-8">
                      <span className="font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                        {service.title}
                      </span>
                      <span className="relative h-14 w-28 overflow-hidden rounded-[6px] bg-bg/20 md:h-16 md:w-36">
                        <Image
                          src={service.marqueeImage}
                          alt=""
                          width={320}
                          height={180}
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span className="meta-mono">{service.accentTag}</span>
                      <ArrowUpRight className="h-6 w-6" strokeWidth={2} />
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
