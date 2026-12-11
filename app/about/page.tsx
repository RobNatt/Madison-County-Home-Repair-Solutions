import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Ph, PhTag } from "@/components/Placeholder";
import { PhotoSlot } from "@/components/PhotoSlot";
import { SectionHeader } from "@/components/SectionHeader";
import { photos } from "@/lib/photos";
import { site, fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("About Rusty Wiseman, Carpenter in Ennis, Montana"),
  description:
    "Rusty Wiseman, a carpenter for 40+ years, built custom homes at the Yellowstone Club. Now he runs a handyman business in Ennis, Madison County, Montana.",
  alternates: { canonical: "/about" },
};

const basics: [string, ReactNode][] = [
  ["Licensed & insured", site.license.value ?? "Yes, in Montana"],
  ["Based in", "Ennis, Montana"],
  ["Works", "Madison County, Montana, plus Big Sky, West Yellowstone and Bozeman"],
  ["Hours", `Calls and texts ${site.hours}`],
  ["Billing", "Hourly. Ask Rusty for his rate."],
  ["Easiest way to reach him", "Text, with a photo of the job"],
  ["Phone", site.phone.display],
  ["Won't do", "Licensed plumbing, electrical or roofing work"],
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
            <p className="text-graphite">
              Rusty has been doing this work for more than 40 years, and he&apos;s lived in the Madison Valley for 35 of
              them. He&apos;s a carpenter first. If it&apos;s made of wood, he can build it, fix it or make it fit.
            </p>
            <p className="text-graphite">
              Most of his career has been spent on big custom homes, many of them between 10,000 and 15,000 square
              feet, including homes at the Yellowstone Club in Big Sky and a 20,000-square-foot home on a mountaintop
              outside Cody, Wyoming. He&apos;s built a number of off-grid homes too, running on generators and solar.
            </p>
            <p className="text-graphite">
              He started Madison County Home Repair Solutions because people here kept saying the same thing: nobody
              will come fix the small stuff. Plenty of contractors want the big builds. Rusty will patch the drywall
              so you can&apos;t tell it was there, rehang the door that sticks, or work through a list of small jobs in
              one visit. He works by the hour, shows up when he says he will, and does the work himself.
            </p>
            <p className="text-graphite">
              He&apos;s hands-on every day. When a bigger job needs a crew, he brings in independent tradesmen who carry
              their own licenses.
            </p>
            <blockquote className="font-display border-l-4 border-gold pl-5 text-2xl font-bold leading-snug text-navy">
              &ldquo;A hole in drywall? I know how to fix that and make it look like it wasn&apos;t there.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      <section className="pb-[72px] lg:pb-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader eyebrow="Who he works for" title="Second homes, and more locals." />
          <div className="max-w-[65ch] space-y-5 text-graphite">
            <p>
              Most of his jobs today are for second-home owners who can&apos;t be here to watch the work, so he&apos;s used
              to sending photos and keeping people posted. He&apos;d like to do more for the folks who live in the valley
              year-round too.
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
