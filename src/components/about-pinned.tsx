"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function AboutPinned() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || !sectionRef.current || !pinRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 110px",
        end: "bottom bottom-=80",
        pin: pinRef.current,
        pinSpacing: false,
      });

      const items = gsap.utils.toArray<HTMLElement>(".about-milestone");
      const tweens = items.map((el) =>
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }),
      );

      return () => {
        st.kill();
        tweens.forEach((tw) => tw.kill());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line py-24 md:py-36"
    >
      <div className="agency-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left pinned headline column */}
          <div className="lg:col-span-5">
            <div ref={pinRef} className="space-y-5">
              <p className="meta-mono flex items-center gap-2 text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span>{SITE_CONFIG.about.eyebrow}</span>
              </p>
              <h2
                id="about-heading"
                className="font-display-tight text-[clamp(2.25rem,4.5vw,4rem)] font-bold text-ink"
              >
                {SITE_CONFIG.about.pinnedHeadline}
              </h2>
              <p className="max-w-[38ch] text-base leading-relaxed text-ink-muted">
                Four pillars guide every line of design and engineering we ship.
              </p>
            </div>
          </div>

          {/* Right scrolling narrative column */}
          <div className="space-y-8 lg:col-span-7">
            {SITE_CONFIG.about.milestones.map((m) => (
              <div
                key={m.index}
                className="about-milestone theme-surface rounded-[16px] border border-line bg-surface p-7 md:p-10"
              >
                <p className="meta-mono mb-4 text-accent">{m.index} / Pillar</p>
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-ink md:text-3xl">
                  {m.title}
                </h3>
                <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted md:text-lg">
                  {m.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
