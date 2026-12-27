"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2, X } from "lucide-react";
import { useInquiry } from "@/components/inquiry-provider";
import { BUDGET_OPTIONS, inquirySchema, SERVICE_OPTIONS } from "@/lib/inquiry-schema";
import { SITE_CONFIG } from "@/config/site";

export function ContactDrawer() {
  const { isOpen, closeDrawer } = useInquiry();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [scope, setScope] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeDrawer]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = inquirySchema.safeParse({ name, email, service, budget, scope });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        message?: string;
      };
      if (!res.ok || !json.ok) {
        setError(json.message ?? "Unable to send inquiry right now.");
        return;
      }
      setRefId(json.referenceId ?? "G2W-OK");
      setName("");
      setEmail("");
      setScope("");
    } catch {
      setError("Network error. Email hello@glode2web.xyz directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ transform: "translateX(100%)" }}
            animate={{ transform: "translateX(0%)" }}
            exit={{ transform: "translateX(100%)" }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 flex h-[100dvh] w-full max-w-xl flex-col overflow-y-auto border-l border-line bg-surface p-6 md:p-10"
          >
            <div className="mb-8 flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="meta-mono text-accent">
                  {SITE_CONFIG.availability.status}
                </p>
                <h2
                  id="inquiry-drawer-title"
                  className="mt-1 font-display text-3xl font-bold text-ink"
                >
                  Start a project
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close inquiry drawer"
                className="pressable inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-line bg-bg text-ink hover:border-accent"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {refId ? (
              <div className="rounded-[12px] border border-line bg-bg p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[6px] bg-accent text-accent-ink">
                  <Check className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </div>
                <p className="meta-mono text-accent">Confirmed · {refId}</p>
                <p className="mt-2 font-display text-xl font-bold text-ink">
                  Brief received — expect a reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRefId(null);
                    closeDrawer();
                  }}
                  className="pressable mt-6 inline-flex min-h-[44px] items-center rounded-[6px] bg-ink px-5 text-sm font-medium text-bg"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="d-name" className="mb-1.5 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="d-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Lindholm"
                    className="min-h-[48px] w-full rounded-[6px] border border-line bg-bg px-4 text-sm text-ink focus-visible:border-accent"
                  />
                </div>
                <div>
                  <label htmlFor="d-email" className="mb-1.5 block text-sm font-medium text-ink">
                    Work email
                  </label>
                  <input
                    id="d-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@company.com"
                    className="min-h-[48px] w-full rounded-[6px] border border-line bg-bg px-4 text-sm text-ink focus-visible:border-accent"
                  />
                </div>
                <div>
                  <label htmlFor="d-service" className="mb-1.5 block text-sm font-medium text-ink">
                    Service
                  </label>
                  <select
                    id="d-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="min-h-[48px] w-full rounded-[6px] border border-line bg-bg px-4 text-sm text-ink focus-visible:border-accent"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-surface text-ink">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <fieldset>
                  <legend className="mb-1.5 block text-sm font-medium text-ink">
                    Budget range
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {BUDGET_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setBudget(opt)}
                        aria-pressed={budget === opt}
                        className={`pressable min-h-[44px] rounded-[6px] border px-2 text-xs font-medium tabular ${
                          budget === opt
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-line bg-bg text-ink-muted hover:border-line-strong"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="d-scope" className="mb-1.5 block text-sm font-medium text-ink">
                    Project scope{" "}
                    <span className="font-normal text-ink-subtle">(optional)</span>
                  </label>
                  <textarea
                    id="d-scope"
                    rows={4}
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    placeholder="Share your target launch date, goals, and existing site URL."
                    className="w-full rounded-[6px] border border-line bg-bg p-4 text-sm text-ink focus-visible:border-accent"
                  />
                </div>
                {error ? (
                  <p role="alert" className="text-sm font-medium text-accent">
                    Error: {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group pressable inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[6px] bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90 disabled:opacity-65"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <>
                      <span>Send brief</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
