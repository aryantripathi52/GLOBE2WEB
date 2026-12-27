"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { OpenInquiryButton } from "@/components/inquiry-provider";
import { BrandWordmark } from "@/components/brand-wordmark";

export function StickyFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [height, setHeight] = useState(520);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const update = () => setHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      {/* Spacer allowing main (z-10) to scroll cleanly off and reveal the sticky footer (z-0) */}
      <div
        className="hidden md:block"
        style={{ height }}
        aria-hidden="true"
      />

      <footer
        id="contact"
        ref={footerRef}
        className="theme-surface border-t border-line bg-surface md:fixed md:inset-x-0 md:bottom-0 md:z-0"
      >
        <div className="agency-container py-16 md:py-24">
          <div className="flex flex-col items-start justify-between gap-10 border-b border-line pb-14 lg:flex-row lg:items-end">
            <div>
              <p className="meta-mono mb-4 text-accent">
                {SITE_CONFIG.availability.status} · {SITE_CONFIG.availability.slots}
              </p>
              <h2 className="font-display-tight text-[clamp(2.75rem,7vw,6.25rem)] font-bold text-ink">
                Glow + Code Your Next Site
              </h2>
              <div className="mt-5 flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-white p-[2px]">
                  <Image
                    src={SITE_CONFIG.logo}
                    alt="Glode2Web circular globe emblem logo"
                    width={44}
                    height={44}
                    className="h-full w-full rounded-full object-cover"
                  />
                </span>
                <BrandWordmark sizeClass="text-xl" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <OpenInquiryButton className="group pressable inline-flex min-h-[52px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[6px] bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
              </OpenInquiryButton>

              <button
                type="button"
                onClick={copyEmail}
                aria-label={`Copy email address ${SITE_CONFIG.email}`}
                className="pressable inline-flex min-h-[52px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[6px] border border-line-strong bg-bg px-5 text-sm font-medium text-ink hover:border-accent"
              >
                <span>{copied ? "Copied email" : SITE_CONFIG.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-accent" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              {SITE_CONFIG.nav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-ink-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center text-ink-muted transition-colors hover:text-ink"
              >
                Contact
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              {SITE_CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-ink-muted transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="pressable inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-[6px] border border-line bg-bg px-4 text-xs font-medium text-ink hover:border-accent"
            >
              <span className="meta-mono">Top</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <p className="meta-mono mt-8 text-ink-subtle">
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
