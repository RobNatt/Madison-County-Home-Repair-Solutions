import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { site, fitTitle } from "@/lib/site";
import { townHref } from "@/lib/towns";

// Target: "handyman Madison County MT"
export const metadata: Metadata = {
  title: fitTitle("Service Area: Ennis & Madison County, MT"),
  description:
    "Towns Rusty Wiseman works in from Ennis, MT: the Madison Valley, Virginia City, the Ruby Valley, the north end of Madison County and Big Sky.",
  alternates: { canonical: "/service-area" },
};

/**
 * Towns grouped by area. A town only shows if it's still in site.towns, so striking a
 * town from lib/site.ts removes it here too. Towns with a page (lib/towns.ts) link to it.
 */
const areas: { name: string; note: string; towns: string[] }[] = [
  { name: "Madison Valley", note: "Home base. Ennis and the valley along the river.", towns: ["Ennis", "Cameron", "McAllister", "Jeffers"] },
  { name: "Alder Gulch", note: "Over the pass to the old mining towns.", towns: ["Virginia City", "Nevada City"] },
  { name: "Ruby Valley", note: "West of the Tobacco Roots.", towns: ["Alder", "Laurin", "Sheridan", "Twin Bridges"] },
  { name: "North end of the county", note: "Toward the Jefferson River.", towns: ["Harrison", "Pony", "Norris"] },
  { name: "Big Sky", note: "Over the Madison Range, including the Yellowstone Club.", towns: ["Big Sky"] },
];

export default function ServiceAreaPage() {
  const served = new Set<string>(site.towns.value);
  const groups = areas
    .map((a) => ({ ...a, towns: a.towns.filter((t) => served.has(t)) }))
    .filter((a) => a.towns.length > 0);

  return (
    <>
      <PageHero eyebrow="Service area · Madison County, Montana" title="Where Rusty works in Madison County, Montana.">
        <p>
          Based in Ennis and working across Madison County, Montana (the one in southwest Montana, home to the Madison Valley, Virginia City and the Ruby Valley) and over to Big Sky. For new work he also drives to{" "}
          {site.driveTo.join(" and ")}. If your town isn&apos;t listed, text anyway.
        </p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <SectionHeader title="Towns served" intro={<p>Rusty has done jobs in every town on this list.</p>} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {groups.map((g) => (
              <li key={g.name} className="rounded-md border border-line bg-card p-6">
                <p className="font-display text-xl font-bold text-navy">{g.name}</p>
                <p className="mt-1 text-base text-graphite">{g.note}</p>
                <p className="mt-4 text-lg">
                  {g.towns.map((t, i) => {
                    const href = townHref(t);
                    return (
                      <span key={t}>
                        {i > 0 && " · "}
                        {href ? (
                          <Link href={href} className="font-semibold text-navy underline underline-offset-4">
                            {t}
                          </Link>
                        ) : (
                          t
                        )}
                      </span>
                    );
                  })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            eyebrow="Out-of-town owners"
            title="Own a place here but live somewhere else?"
            intro={
              <p>
                Plenty of cabins and second homes in the county belong to people who aren&apos;t here most of the year.
                Rusty can go and look, fix it and send photos.
              </p>
            }
          />
          <ul className="self-center">
            {[
              ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
              ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
              ["/repairs", "Home repairs"],
              ["/remodels-carpentry", "Remodels & carpentry"],
            ].map(([href, label]) => (
              <li key={href} className="border-b border-line">
                <Link href={href} className="flex min-h-12 items-center justify-between font-semibold text-navy">
                  {label}
                  <span aria-hidden="true" className="text-gold-deep">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Not sure if you're in range?">Text Rusty your town and what needs doing.</CtaBand>
    </>
  );
}
