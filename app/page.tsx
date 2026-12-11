import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactPair } from "@/components/ContactButtons";
import { CtaBand } from "@/components/CtaBand";
import { ArrowIcon } from "@/components/Icons";
import { JobForm } from "@/components/JobForm";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkStrip } from "@/components/WorkStrip";
import { heroImage, recentWork } from "@/lib/photos";
import { services } from "@/lib/services";
import { site, smsHref } from "@/lib/site";

// Target keyword: "handyman Ennis MT"
export const metadata: Metadata = {
  title: { absolute: `Handyman in Ennis, MT | ${site.name}` },
  description:
    "Handyman in Ennis, Madison County, Montana. Rusty Wiseman does repairs, remodels, carpentry, cabinets, paint, drywall, flooring and tile across the county.",
  alternates: { canonical: "/" },
};

const nearbyTowns = ["Cameron", "Virginia City", "Harrison", "Sheridan", "Norris"];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero + job form ---------- */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-10 lg:pb-20 lg:pt-16">
          <div className="lg:col-start-1 lg:row-start-1 lg:pt-6">
            <span aria-hidden="true" className="mb-4 block h-1 w-12 bg-gold" />
            <p className="text-label mb-3 text-gold-deep">Handyman · Ennis, Madison County, Montana</p>
            <h1 className="text-display max-w-[16ch]">The Madison Valley handyman who actually shows up.</h1>
            <p className="mt-5 max-w-[52ch] text-xl leading-relaxed text-graphite">
              Repairs, remodels and carpentry for homes in Ennis and the towns of Madison County, Montana:{" "}
              {nearbyTowns.join(", ")} and the rest of the county, plus Big Sky.
            </p>
            <ContactPair className="mt-8" />
            <p className="font-display mt-8 text-xl font-bold text-navy">{site.tagline}</p>
            <p className="mt-2 text-base text-graphite">
              Licensed &amp; insured in Montana · Run by {site.owner}: a carpenter for 40+ years, and an Ennis local
              for 35
              {site.license.value ? ` · ${site.license.value}` : ""}
            </p>
          </div>
          {/* DOM order = phone order: copy, form, then photo. Desktop puts the form in the right column. */}
          <div id="job-form" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <JobForm />
          </div>
          <figure className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={2048}
              height={1360}
              sizes="(min-width: 1180px) 600px, (min-width: 1024px) 52vw, 100vw"
              className="aspect-[3/2] w-full rounded-md object-cover object-[30%_60%]"
            />
          </figure>
        </div>
      </section>

      {/* ---------- What Rusty fixes: hardware-store aisle list, not icon cards ---------- */}
      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="What Rusty fixes"
              title="Most of what goes wrong with a house."
              intro={
                <>
                  <p>Big jobs and small ones. If it&apos;s not on the list, ask anyway.</p>
                </>
              }
            />
          </div>
          <ul className="border-b border-line">
            {services.map((s) => (
              <li key={s.name} className="border-t border-line">
                <Link
                  href={s.href ?? `/${s.page}`}
                  className="group grid gap-1 py-5 sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-xl font-bold text-navy">{s.name}</span>
                  <span className="text-graphite">{s.line}</span>
                  <ArrowIcon className="hidden size-5 text-gold-deep transition-transform group-hover:translate-x-1 sm:block" />
                </Link>
              </li>
            ))}
            <li className="border-t border-line py-5 sm:grid sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
              <span className="font-display text-xl font-bold text-navy">And more</span>
              <span className="text-graphite">
                Not sure if it&apos;s a handyman job?{" "}
                <a href={smsHref("Hi Rusty, is this something you do? ")} className="font-semibold text-navy underline">
                  Text Rusty a photo and ask.
                </a>
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- Why it's hard to get help out here ---------- */}
      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <SectionHeader
            eyebrow="Out here"
            title="Why it's hard to get anyone to come fix things."
            intro={
              <p>
                If you&apos;ve tried to get a small job done in the Madison Valley, you already know. It isn&apos;t
                that nobody wants the work. The way things are set up just makes it hard.
              </p>
            }
          />
          <ol className="divide-y divide-line border-y border-line">
            <li className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6">
              <span className="font-display text-3xl font-extrabold text-gold-deep">1</span>
              <div>
                <h3 className="text-xl font-bold">Small towns, not many tradespeople</h3>
                <p className="mt-2 text-graphite">
                  A town the size of Ennis supports only a handful of people who do this kind of work, and everyone
                  in the valley is calling the same few numbers.
                </p>
              </div>
            </li>
            <li className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6">
              <span className="font-display text-3xl font-extrabold text-gold-deep">2</span>
              <div>
                <h3 className="text-xl font-bold">Long drives</h3>
                <p className="mt-2 text-graphite">
                  Houses are spread out along the river and up the side roads. For a lot of contractors, a two-hour
                  fix plus a long round trip isn&apos;t worth putting on the calendar.
                </p>
              </div>
            </li>
            <li className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6">
              <span className="font-display text-3xl font-extrabold text-gold-deep">3</span>
              <div>
                <h3 className="text-xl font-bold">Booked solid, or based in Bozeman</h3>
                <p className="mt-2 text-graphite">
                  The local trades are booked out for months. The bigger outfits work out of Bozeman, an hour or more
                  each way, and small jobs in the valley sit at the bottom of their list.
                </p>
              </div>
            </li>
          </ol>
        </div>
        <div className="mx-auto mt-10 max-w-[1180px] px-4 sm:px-6 lg:pl-[calc(5/11*100%+2rem)]">
          <p className="max-w-[60ch] text-xl font-semibold text-navy">
            Rusty is based right here in Ennis. Text him about the small job too.
          </p>
        </div>
      </section>

      {/* ---------- In Rusty's words (from his Dec 2 intake call) ---------- */}
      <section className="on-navy bg-navy py-[72px] text-paper lg:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <figure className="max-w-[40ch]">
            <span aria-hidden="true" className="mb-6 block h-1 w-12 bg-gold" />
            <blockquote className="font-display text-3xl font-bold leading-snug text-paper sm:text-4xl">
              &ldquo;I do what I say I&apos;m going to do, and I show up.&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-lg text-paper/85">
              {site.owner}. Carpenter for 40+ years, in Ennis for 35. From custom homes at the Yellowstone Club to the
              door that won&apos;t latch.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Recent work strip (only once there are real job photos) ---------- */}
      {recentWork.some((w) => w.src) && (
        <>
      <section className="overflow-hidden py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              eyebrow="Recent work"
              title="Jobs around the valley."
            />
          </div>
          <WorkStrip items={recentWork.filter((j) => j.src)} />
        </div>
      </section>
        </>
      )}

      {/* ---------- Towns served ---------- */}
      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader
            eyebrow="Where Rusty works"
            title="Ennis, the county, and over to Big Sky."
            intro={
              <>
                <p>
                  If you&apos;re in one of these towns, or somewhere between them, Rusty can likely get out to you.
                  Not sure?{" "}
                  <a href={smsHref("Hi Rusty, do you work out near ")} className="font-semibold text-navy underline">
                    Text and ask.
                  </a>
                </p>
                <p className="mt-4">
                  For new work Rusty also drives to {site.driveTo.join(" and ")}.{" "}
                  <Link href="/service-area" className="font-semibold text-navy underline">
                    See every town
                  </Link>
                </p>
              </>
            }
          />
          <ul className="grid grid-cols-2 gap-x-6 self-center sm:grid-cols-3">
            {site.towns.value.map((town) => (
              <li key={town} className="flex items-baseline gap-2 border-b border-line py-3">
                <span aria-hidden="true" className="font-display font-extrabold text-gold-deep">+</span>
                <span className={`font-display text-lg font-bold ${town === "Ennis" ? "text-navy" : "text-ink"}`}>
                  {town}
                  {town === "Ennis" && <span className="text-label ml-2 align-middle text-gold-deep">Home base</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- How it works: a timeline, not three equal cards ---------- */}
      <section className="py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <SectionHeader eyebrow="How it works" title="Three steps. No runaround." className="mb-12" />
          <ol className="relative grid gap-10 border-l-4 border-gold pl-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] lg:gap-12 lg:border-l-0 lg:border-t-4 lg:pl-0 lg:pt-8">
            <li>
              <p className="text-label text-gold-deep">Step 1</p>
              <h3 className="mt-1 text-2xl font-bold">Call or text Rusty</h3>
              <p className="mt-2 text-graphite">
                Tell him what&apos;s wrong and where you are. A photo helps.
              </p>
              <ContactPair className="mt-5" />
            </li>
            <li>
              <p className="text-label text-gold-deep">Step 2</p>
              <h3 className="mt-1 text-2xl font-bold">Rusty comes out</h3>
              <p className="mt-2 text-graphite">He looks at the job in person and talks through what it needs.</p>
            </li>
            <li>
              <p className="text-label text-gold-deep">Step 3</p>
              <h3 className="mt-1 text-2xl font-bold">It gets fixed, at an hourly rate</h3>
              <p className="mt-2 text-graphite">
                Rusty does the work and bills by the hour, so you pay for the time the job actually takes. Ask him for
                his rate when you get in touch.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {site.features.rentals && (
        <section className="border-t border-line">
          <Link
            href="/rentals-second-homes"
            className="group mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6"
          >
            <span>
              <span className="font-display block text-xl font-bold text-navy">
                Own a cabin or rental you&apos;re not always at?
              </span>
              <span className="text-graphite">How Rusty works with second homes and rentals in the valley.</span>
            </span>
            <span className="inline-flex items-center gap-2 font-semibold text-navy">
              Rentals &amp; second homes
              <ArrowIcon className="size-5 text-gold-deep transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </section>
      )}

      <CtaBand />
    </>
  );
}
