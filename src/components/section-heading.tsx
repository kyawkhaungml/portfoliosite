/** Mono eyebrow + dotted gradient display title used at the top of each section. */
export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-zanah/40 sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="dot-text gradient font-display text-3xl tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
  );
}
