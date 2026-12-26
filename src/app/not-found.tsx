import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="agency-container flex min-h-[75svh] flex-col items-start justify-center py-28">
      <p className="meta-mono mb-4 text-accent">404</p>
      <h1 className="font-display-tight text-[clamp(3rem,7vw,5.5rem)] font-bold text-ink">
        Page not found.
      </h1>
      <Link
        href="/"
        className="pressable mt-8 inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-[6px] bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span>Return home</span>
      </Link>
    </section>
  );
}
