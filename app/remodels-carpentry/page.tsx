import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { SubPageLinks } from "@/components/SubPageView";
import { subPagesFor } from "@/lib/pages";
import { PageHero } from "@/components/PageHero";
import { PhTag } from "@/components/Placeholder";
import { PhotoSlot } from "@/components/PhotoSlot";
import { SectionHeader } from "@/components/SectionHeader";
import { photos } from "@/lib/photos";
import { remodelExamples } from "@/lib/services";
import { site } from "@/lib/site";

// Target keyword: "remodeling contractor Ennis MT"
export const metadata: Metadata = {
  title: "Remodeling Contractor in Ennis, MT",
  description:
    "Remodeling contractor and carpenter in Ennis, MT. Kitchen and bath updates, cabinetry, finish carpentry, flooring and tile by Rusty Wiseman, licensed and insured.",
  alternates: { canonical: "/remodels-carpentry" },
};

export default function RemodelsPage() {
  return (
    <>
      <PageHero
        eyebrow="Remodeling contractor · Ennis, MT"
        title="Remodels and carpentry from a carpenter who builds it to fit."
        aside={<PhotoSlot photo={photos.remodelsHero} priority />}
      >
        <p>
          {site.owner} is a natural carpenter. When a remodel needs trim fitted to a crooked wall or a cabinet built
          for an odd corner, he&apos;s the one doing it.
        </p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="Remodels & carpentry"
              title="Bigger jobs, same person start to finish."
              intro={<PhTag>List to confirm with Rusty</PhTag>}
            />
          </div>
          <ul className="border-b border-line">
            {remodelExamples.map((r) => (
              <li key={r.name} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
                <h3 className="text-xl font-bold">{r.name}</h3>
                <p className="text-graphite">{r.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <SectionHeader eyebrow="How a remodel starts" title="A walk-through, then a plan you both agree on." className="mb-10" />
          <ol className="grid gap-8 border-l-4 border-gold pl-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,4fr)] lg:border-l-0 lg:border-t-4 lg:pl-0 lg:pt-8">
            <li>
              <h3 className="text-xl font-bold">Text or call with the idea</h3>
              <p className="mt-2 text-graphite">A few photos of the room and a sentence on what you want it to be.</p>
            </li>
            <li>
              <h3 className="text-xl font-bold">Rusty walks the space</h3>
              <p className="mt-2 text-graphite">
                He looks at what&apos;s there and what it will take. You talk through scope and materials.
              </p>
            </li>
            <li>
              <h3 className="text-xl font-bold">The work, billed hourly</h3>
              <p className="mt-2 text-graphite">Ask Rusty his hourly rate and how he handles materials on bigger jobs.</p>
            </li>
          </ol>
        </div>
      </section>

      <SubPageLinks title="More on remodels and carpentry" pages={subPagesFor("remodels-carpentry")} />

      <CtaBand title="Thinking about a remodel?">
        Send Rusty a few photos of the room and what you have in mind. It&apos;s the quickest way to find out if
        it&apos;s a fit.
      </CtaBand>
    </>
  );
}
