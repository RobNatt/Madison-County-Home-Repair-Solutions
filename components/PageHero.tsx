import type { ReactNode } from "react";
import { ContactPair } from "./ContactButtons";

/**
 * Inner-page hero: left-aligned copy and the Text/Call pair, with an optional aside
 * on the right (photo placeholder or quick facts). Never centered (brief).
 */
export function PageHero({
  eyebrow,
  title,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:py-20">
        <div>
          <span aria-hidden="true" className="mb-4 block h-1 w-12 bg-gold" />
          <p className="text-label mb-3 text-gold-deep">{eyebrow}</p>
          <h1 className="text-h1 max-w-[20ch]">{title}</h1>
          <div className="mt-5 max-w-[60ch] text-lg text-graphite">{children}</div>
          <ContactPair className="mt-8" />
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </section>
  );
}
