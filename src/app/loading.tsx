export default function Loading() {
  return (
    <div
      className="agency-container flex min-h-[70svh] items-center justify-center pt-24"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 text-sm font-medium text-ink-muted">
        <span className="h-2.5 w-2.5 animate-pulse rounded-[2px] bg-accent" aria-hidden="true" />
        <span>Loading GLOBE2WEB</span>
      </div>
    </div>
  );
}
