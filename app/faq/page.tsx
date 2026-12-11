import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { PhTag } from "@/components/Placeholder";
import { SectionHeader } from "@/components/SectionHeader";
import type { Faq } from "@/lib/pages";
import { fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("Questions About Handyman Work in Ennis, MT"),
  description:
    "Answers to common questions about hiring Rusty Wiseman for home repairs, remodels and carpentry in Ennis and Madison County, MT.",
  alternates: { canonical: "/faq" },
};

/** Keep every answer true to what Rusty has confirmed. Nothing about prices, timelines or reviews. */
const faqs: Faq[] = [
  {
    q: "What's the fastest way to get a job looked at?",
    a: "Text Rusty a photo of the problem, one from a few steps back, your town, and how soon you need it. He'll tell you whether it's a job he can take on.",
  },
  {
    q: "How is the work billed?",
    a: "By the hour. Ask Rusty for his hourly rate when you text.",
  },
  {
    q: "Is a small job worth a call?",
    a: "Yes. A list of small fixes done in one visit is a good reason to get in touch.",
  },
  {
    q: "Which towns do you work in?",
    a: "Ennis and towns across Madison County, Montana, from Cameron and Virginia City to Sheridan, Twin Bridges, Harrison and Norris, plus Big Sky. The service area page lists them all. If yours isn't there, text anyway.",
  },
  {
    q: "I don't live here full-time. Can you still help?",
    a: "Yes. Agree on access ahead of time, and Rusty sends photos of the finished work so you can see it from wherever you are.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes, licensed and insured in Montana. Ask Rusty for his registration number and proof of insurance when you text; any good contractor will show you both.",
  },
  {
    q: "Do you do plumbing, electrical or roofing?",
    a: "Small fixes, yes: swapping a ceiling fan or fixing a leaky faucet. Rusty isn't a licensed plumber, electrician or roofer, so bigger work in those trades goes to someone who is. He'll say which is which before any work starts.",
  },
  {
    q: "Does Rusty do the work himself?",
    a: "Yes. He's hands-on every day. When a bigger job needs a crew, he brings in independent tradesmen who carry their own licenses.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Questions · Ennis, MT" title="Questions people ask before they text.">
        <p>
          Short answers to the common ones. For anything else, text Rusty. That&apos;s quicker than reading a long page.
        </p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <SectionHeader title="Common questions" intro={<p><PhTag>Answers to confirm with Rusty</PhTag></p>} />
            <FaqList faqs={faqs} className="mt-8" />
          </div>
          <aside className="self-start rounded-md border border-line bg-card p-6">
            <p className="text-label text-gold-deep">More detail</p>
            <ul className="mt-3">
              {[
                ["/repairs", "Home repairs"],
                ["/remodels-carpentry", "Remodels & carpentry"],
                ["/rentals-second-homes", "Rentals & second homes"],
                ["/service-area", "Towns served"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
