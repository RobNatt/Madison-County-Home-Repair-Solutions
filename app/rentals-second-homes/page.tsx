import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { SubPageLinks } from "@/components/SubPageView";
import { subPagesFor } from "@/lib/pages";
import { PageHero } from "@/components/PageHero";
import { PhTag } from "@/components/Placeholder";
import { SectionHeader } from "@/components/SectionHeader";
import { site } from "@/lib/site";

/**
 * Optional page. Turn it off with site.features.rentals = false in lib/site.ts:
 * the route 404s and it drops out of the nav, footer, Home teaser and sitemap.
 */
export const metadata: Metadata = site.features.rentals
  ? {
      title: "Rentals & Second Homes in the Madison Valley",
      description:
        "Repairs and upkeep for cabins, vacation rentals and second homes around Ennis, MT, for owners who aren't always in the valley.",
      alternates: { canonical: "/rentals-second-homes" },
    }
  : { robots: { index: false } };

const asks = [
  ["Repairs between guests", "Something broke and the next booking is soon. Text the address and what happened."],
  ["Getting a place ready for the season", "A list of fixes to get through before you or your guests arrive."],
  ["Punch lists from your property manager", "Hand Rusty the list and he works through it at an hourly rate."],
  ["Photos when it's done", "So you can see the work from wherever you are."],
] as const;

export default function RentalsPage() {
  if (!site.features.rentals) notFound();

  return (
    <>
      <PageHero eyebrow="Rentals & second homes · Madison Valley" title="Own a place here but don't live here full-time?">
        <p>
          Cabins and rentals don&apos;t wait for you to be in town before something breaks. Rusty can be the person in
          the valley who goes and looks at it.
        </p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader
            eyebrow="What owners ask for"
            title="Repairs while you're away."
            intro={<PhTag>Whole page to confirm with Rusty</PhTag>}
          />
          <ul className="border-b border-line">
            {asks.map(([t, d]) => (
              <li key={t} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6">
                <h3 className="text-xl font-bold">{t}</h3>
                <p className="text-graphite">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SubPageLinks title="More for owners who live elsewhere" pages={subPagesFor("rentals-second-homes")} />

      <CtaBand title="Have a place in the valley that needs attention?">
        Text Rusty the address, a photo if you have one, and what needs doing. He&apos;ll let you know what he can do.
      </CtaBand>
    </>
  );
}
