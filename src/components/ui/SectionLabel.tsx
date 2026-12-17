type SectionLabelProps = { index: string; children: React.ReactNode; tone?: "dark" | "light" };

/** Chapter marker: "01 — Manifesto". */
export function SectionLabel({ index, children, tone = "dark" }: SectionLabelProps) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${tone === "dark" ? "text-ash" : "text-stone"}`} data-reveal>
      <span className="font-display text-base tracking-normal text-rosso not-italic">{index}</span>
      <span aria-hidden className="h-px w-10 bg-rosso" />
      {children}
    </p>
  );
}
