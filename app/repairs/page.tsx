import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { SubPageLinks } from "@/components/SubPageView";
import { subPagesFor } from "@/lib/pages";
import { PageHero } from "@/components/PageHero";
import { Ph, PhTag } from "@/components/Placeholder";
import { PhotoSlot } from "@/components/PhotoSlot";
import { SectionHeader } from "@/components/SectionHeader";
import { photos } from "@/lib/photos";
import { repairExamples } from "@/lib/services";
import { site, smsHref } from "@/lib/site";

// Target keyword: "home repair Ennis MT"
export const metadata: Metadata = {
  title: "Home Repair in Ennis, MT",
  description:
    "Home repair in Ennis, MT and the Madison Valley: drywall, paint, doors, trim, flooring, tile and the punch list you've been putting off. Text Rusty a photo of the job.",
  alternates: { canonical: "/repairs" },
};

const whatToSend = [
  ["A photo or two", "Of the problem, and one from a few steps back so Rusty can see what's around it."],
  ["Your town", "And roughly where. Up a side road is fine, just say so."],
  ["How soon", "Whether it's urgent or something you'd like done before the season."],
] as const;

export default function RepairsPage() {
  return (
    <>
      <PageHero
        eyebrow="Home repair · Ennis, MT"
        title="Home repair in Ennis, for the jobs that keep getting put off."
        aside={<PhotoSlot photo={photos.repairsHero} priority />}
      >
        <p>
          The door that sticks, the drywall hole, the tile that cracked last winter. Text Rusty a photo, tell him
          where you are, and he&apos;ll let you know when he can get out there.
        </p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader
            eyebrow="Repairs"
            title="The small stuff you've been putting off."
            intro={
              <>
                <p>Save them up for one visit if you like. A list of small fixes is a good reason to text.</p>
                <p className="mt-4">
                  <PhTag>List to confirm with Rusty</PhTag>
                </p>
              </>
            }
          />
          <ul className="grid self-center sm:grid-cols-2 sm:gap-x-8">
            {repairExamples.map((r) => (
              <li key={r} className="flex gap-3 border-b border-line py-4">
                <span aria-hidden="true" className="font-display font-extrabold text-gold-deep">
                  +
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <SectionHeader eyebrow="Getting it fixed" title="What to send when you text." />
            <ol className="mt-8 space-y-5">
              {whatToSend.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                  <span className="font-display text-2xl font-extrabold text-gold-deep">{i + 1}</span>
                  <p>
                    <strong className="text-navy">{t}.</strong> <span className="text-graphite">{d}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="self-start rounded-md border border-line bg-paper p-6">
            <p className="text-label text-gold-deep">How it&apos;s billed</p>
            <p className="font-display mt-2 text-2xl font-bold text-navy">By the hour.</p>
            <p className="mt-2 text-graphite">You pay for the time the job takes. Ask Rusty for his hourly rate when you text.</p>
            <a
              href={smsHref("Hi Rusty, what's your hourly rate? The job is: ")}
              data-event="click_to_text"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-navy underline"
            >
              Ask about the rate
            </a>
          </aside>
        </div>
      </section>

      <SubPageLinks title="More on repairs" pages={subPagesFor("repairs")} />

      <CtaBand title="Got a repair that's been waiting?">
        Rusty works in Ennis and the towns around it: <Ph>{site.towns.value.slice(1, 6).join(", ")}</Ph> and more.
        Send a photo and he&apos;ll tell you if it&apos;s a job he can take on.
      </CtaBand>
    </>
  );
}
