import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { guides } from "@/lib/guides";
import { fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("Guides for Madison Valley Homeowners"),
  description:
    "Plain-English guides for homeowners and out-of-town owners around Ennis, MT: winterizing, costs, hiring help from afar and more.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHero eyebrow="Guides · Ennis, MT" title="Guides for homes in the valley.">
        <p>Short, practical answers to the questions people ask Rusty most. No sales pitch, just what to know.</p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="block h-full rounded-md border border-line bg-card p-6 transition-colors hover:border-gold"
                >
                  <span className="font-display text-xl font-bold leading-snug text-navy">{g.title}</span>
                  <span className="mt-3 block text-graphite">{g.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
