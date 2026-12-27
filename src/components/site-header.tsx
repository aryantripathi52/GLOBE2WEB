"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandWordmark } from "@/components/brand-wordmark";
import { SITE_CONFIG } from "@/config/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { useInquiry } from "@/components/inquiry-provider";

export function SiteHeader() {
  const { openDrawer } = useInquiry();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="agency-container flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-[-0.03em] text-ink"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-white p-[1px]">
            <Image
              src={SITE_CONFIG.logo}
              alt="Glode2Web circular globe emblem logo"
              width={36}
              height={36}
              priority
              className="h-full w-full rounded-full object-cover"
            />
          </span>
          <BrandWordmark sizeClass="text-lg" />
        </Link>

        <div className="flex items-center gap-2 md:gap-5">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {SITE_CONFIG.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap px-3.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <button
            type="button"
            onClick={openDrawer}
            className="group pressable hidden min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[6px] bg-ink px-4 text-sm font-semibold text-bg hover:opacity-90 md:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close mobile menu" : "Open mobile menu"}
            aria-expanded={menuOpen}
            className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-line bg-surface text-ink md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-screen custom animated mobile menu with staggered link reveals */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 top-18 z-40 flex h-[calc(100svh-4.5rem)] flex-col justify-between overflow-y-auto bg-bg px-6 py-10 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-2">
              {SITE_CONFIG.nav.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, transform: "translateY(20px)" }}
                  animate={{ opacity: 1, transform: "translateY(0px)" }}
                  transition={{
                    duration: 0.34,
                    delay: idx * 0.06,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[64px] items-baseline justify-between border-b border-line py-4 font-display text-4xl font-bold tracking-[-0.03em] text-ink"
                  >
                    <span>{item.label}</span>
                    <span className="meta-mono text-accent">0{idx + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, transform: "translateY(14px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.34, delay: 0.24 }}
              className="space-y-4 pt-8"
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openDrawer();
                }}
                className="pressable inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[6px] bg-accent px-5 text-sm font-semibold text-accent-ink"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
              <p className="meta-mono text-center text-ink-subtle">
                {SITE_CONFIG.availability.status} · {SITE_CONFIG.email}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
