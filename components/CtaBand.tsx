import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { ContactPair } from "./ContactButtons";

/** Closing call-to-action on every page. Navy band, copy left, buttons right. */
export function CtaBand({ title = "Got something that needs fixing?", children }: { title?: string; children?: ReactNode }) {
  return (
    <section className="on-navy bg-navy text-paper">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:py-20">
        <div>
          <h2 className="text-h2 !text-paper">{title}</h2>
          <p className="mt-3 max-w-[55ch] text-paper/90">
            {children ?? "Text Rusty a photo and a sentence about the problem. He'll tell you whether it's a job he can take on."}
          </p>
          <p className="font-display mt-4 text-lg font-bold text-gold-light">{site.tagline}</p>
        </div>
        <ContactPair tone="navy" />
      </div>
    </section>
  );
}
