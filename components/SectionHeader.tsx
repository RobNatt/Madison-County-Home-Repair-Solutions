import type { ReactNode } from "react";

/**
 * Section header with the signature gold rule (design-system.md §4).
 * The ONLY element that reveals on scroll: a left→right pencil-stroke wipe, then the rule draws.
 */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  onNavy = false,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  onNavy?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <header data-reveal className={`max-w-[40rem] ${className}`}>
      <span aria-hidden="true" className="reveal-rule mb-4 block h-1 w-12 bg-gold" />
      {eyebrow && (
        <p className={`text-label mb-2 ${onNavy ? "text-gold-light" : "text-gold-deep"}`}>{eyebrow}</p>
      )}
      <Tag id={id} className={`reveal-heading ${Tag === "h1" ? "text-h1" : "text-h2"} ${onNavy ? "!text-paper" : ""}`}>
        {title}
      </Tag>
      {intro && <div className={`mt-4 max-w-[65ch] ${onNavy ? "text-paper/90" : "text-graphite"}`}>{intro}</div>}
    </header>
  );
}
