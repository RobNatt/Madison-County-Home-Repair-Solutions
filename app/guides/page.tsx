import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { guides } from "@/lib/guides";
import { fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("Guides for Madison Valley Homeowners"),
  description:
    "Plain-English guides for homeowners and out-of-town owners around Ennis, MT: winterizing, costs, hiring help from afar and more.",
  alternates: { canonical: "/guides" },
};

/** Which guide fits which reader. Slugs must exist in lib/guides.ts. */
const paths: { who: string; why: string; slugs: string[]; service: [string, string] }[] = [
  {
    who: "You own a cabin or second home you're not at all year",
    why: "Start with the winter checklist, then read how to hire and keep track of local help when you're out of state.",
    slugs: ["winterize-montana-cabin", "hiring-from-out-of-state"],
    service: ["/rentals-second-homes", "Rentals & second homes"],
  },
  {
    who: "You're planning a repair or a small remodel",
    why: "Read what moves the cost of a job up or down, and the simple ways to keep it in check before you text Rusty.",
    slugs: ["handyman-cost-rural-montana"],
    service: ["/repairs", "Home repairs"],
  },
  {
    who: "You run a vacation rental or manage someone else's property",
    why: "The out-of-state hiring guide covers access, photos and clear job lists, which is most of what makes remote repairs go smoothly.",
    slugs: ["hiring-from-out-of-state"],
    service: ["/rentals-second-homes/property-managers", "Repairs for property managers"],
  },
];

const bySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function GuidesPage() {
  return (
    <>
      <PageHero eyebrow="Guides · Ennis, MT" title="Guides for homes in the valley.">
        <p>Short, practical answers to the questions people ask Rusty most. No sales pitch, just what to know.</p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="All guides"
            title="Read before you call."
            intro="Each guide is written for homes in Madison County: long winters, owners who aren't always here, and towns a drive apart. Here's what's in each one."
          />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="flex h-full flex-col rounded-md border border-line bg-card p-6 transition-colors hover:border-gold"
                >
                  <span className="font-display text-xl font-bold leading-snug text-navy">{g.title}</span>
                  <span className="mt-3 block text-graphite">{g.intro}</span>
                  <span className="text-label mt-5 block text-gold-deep">Inside</span>
                  <span className="mt-2 block text-sm text-graphite">{g.sections.map((s) => s.h).join(" · ")}</span>
                  <span className="mt-auto block pt-5 text-sm text-graphite">Updated {fmt(g.updated)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <SectionHeader eyebrow="Where to start" title="Which guide do you need?" />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {paths.map((p) => (
              <li key={p.who} className="rounded-md border border-line bg-paper p-6">
                <h3 className="font-display text-lg font-bold leading-snug text-navy">{p.who}</h3>
                <p className="mt-3 text-graphite">{p.why}</p>
                <ul className="mt-4 space-y-2">
                  {p.slugs.map((s) => (
                    <li key={s}>
                      <Link href={`/guides/${s}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                        {bySlug[s].title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-graphite">
                  Related work:{" "}
                  <Link href={p.service[0]} className="text-navy underline underline-offset-4">
                    {p.service[1]}
                  </Link>
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-12 max-w-[65ch] text-graphite">
            <h2 className="font-display text-xl font-bold text-navy">What these guides are, and aren&apos;t</h2>
            <p className="mt-3">
              They&apos;re general advice from a carpenter and handyman, not a quote and not a promise about any one house.
              Where a job belongs to another trade, such as plumbing, electrical, roofing or propane, the guide says so,
              so you know who to call. If you&apos;re not sure whether a job is one Rusty takes on, send him a photo and ask.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
