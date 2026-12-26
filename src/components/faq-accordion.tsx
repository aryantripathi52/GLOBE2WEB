"use client";

import { useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(SITE_CONFIG.faq[0]?.id ?? "");
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, idx: number) {
    const count = SITE_CONFIG.faq.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      btnRefs.current[(idx + 1) % count]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      btnRefs.current[(idx - 1 + count) % count]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      btnRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      btnRefs.current[count - 1]?.focus();
    }
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 md:py-32"
    >
      <div className="agency-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="meta-mono mb-3 text-accent">FAQ</p>
            <h2
              id="faq-heading"
              className="font-display-tight text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold text-ink"
            >
              Common questions.
            </h2>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-ink-muted md:text-base">
              Straight answers on pricing, launch timelines, redesign migrations,
              technical SEO, and ongoing retainers.
            </p>
          </div>

          <div className="border-t border-line lg:col-span-8">
            {SITE_CONFIG.faq.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="border-b border-line">
                  <button
                    ref={(el) => {
                      btnRefs.current[idx] = el;
                    }}
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onKeyDown={(e) => onKeyDown(e, idx)}
                    onClick={() =>
                      setOpenId((prev) => (prev === item.id ? "" : item.id))
                    }
                    className="flex min-h-[76px] w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-accent"
                  >
                    <span className="font-display text-lg font-semibold tracking-[-0.015em] text-ink md:text-xl">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-colors ${
                        isOpen
                          ? "border-accent bg-accent text-accent-ink"
                          : "border-line bg-surface text-ink"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={2} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen}
                    className="faq-panel"
                  >
                    <div className="faq-inner">
                      <p className="max-w-[65ch] pb-7 text-base leading-relaxed text-ink-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
