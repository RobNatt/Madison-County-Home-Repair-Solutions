import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Ph, PhTag } from "@/components/Placeholder";
import { PhotoSlot } from "@/components/PhotoSlot";
import { SectionHeader } from "@/components/SectionHeader";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Rusty Wiseman",
  description:
    "Rusty Wiseman runs Madison County Home Repair Solutions in Ennis, Montana: a licensed and insured handyman and natural carpenter working the Madison Valley.",
  alternates: { canonical: "/about" },
};

const basics: [string, ReactNode][] = [
  ["Licensed & insured", <Ph key="lic">{site.license.value}</Ph>],
  ["Based in", "Ennis, Montana"],
  ["Works", <Ph key="towns">About 40–50 miles around Ennis</Ph>],
  ["Billing", "Hourly. Ask Rusty for his rate."],
  ["Easiest way to reach him", "Text, with a photo of the job"],
  ["Phone", <Ph key="phone">{site.phone.display}</Ph>],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`Meet ${site.owner}.`}
        aside={<PhotoSlot photo={photos.aboutPortrait} priority />}
      >
        <p>{site.name} is Rusty&apos;s business. When you text, you&apos;re texting Rusty.</p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader eyebrow="In his words" title="A natural carpenter." />
          <div className="max-w-[65ch] space-y-5">
            <PhTag>Bio placeholder: write this with Rusty, in his words</PhTag>
            <p className="text-graphite">
              <Ph note="Placeholder bio">
                [How Rusty got into carpentry. Where he learned. How long he&apos;s been in the Madison Valley.]
              </Ph>
            </p>
            <p className="text-graphite">
              <Ph note="Placeholder bio">[What kind of work he likes best, and a job he&apos;s proud of.]</Ph>
            </p>
            <p className="text-graphite">
              <Ph note="Placeholder bio">[Why he started Madison County Home Repair Solutions.]</Ph>
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader eyebrow="The basics" title="Good to know before you call." />
          <dl className="grid border-b border-line sm:grid-cols-2 sm:gap-x-10">
            {basics.map(([dt, dd]) => (
              <div key={dt} className="border-t border-line py-4">
                <dt className="text-label text-gold-deep">{dt}</dt>
                <dd className="font-display mt-1 text-lg font-bold text-navy">{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
