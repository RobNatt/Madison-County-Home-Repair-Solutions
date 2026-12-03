import type { ReactNode } from "react";

/** Plain, readable layout for the privacy policy and terms pages. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-[760px] px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="text-h1">{title}</h1>
      <p className="mt-2 text-graphite">Last updated {updated}</p>
      <div className="legal mt-8 space-y-4 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline">
        {children}
      </div>
    </section>
  );
}
