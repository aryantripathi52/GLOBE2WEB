export function BrandWordmark({
  className = "",
  sizeClass = "text-lg",
}: {
  className?: string;
  sizeClass?: string;
}) {
  return (
    <span
      className={`inline-flex items-baseline whitespace-nowrap font-display tracking-[-0.035em] ${sizeClass} ${className}`}
      aria-label="Glode2Web"
    >
      <span className="font-bold text-ink">GLO</span>
      <span className="font-bold text-accent">DE</span>
      <span className="font-medium text-ink/85">2WEB</span>
    </span>
  );
}
