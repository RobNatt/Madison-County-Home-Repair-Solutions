import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { PhotoSlot } from "@/components/PhotoSlot";
import { SectionHeader } from "@/components/SectionHeader";
import { site, fitTitle } from "@/lib/site";
import { findTown, townPages } from "@/lib/towns";

export const dynamicParams = false;

export function generateStaticParams() {
  return townPages.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = findTown(slug);
  if (!t) return {};
  return {
    title: fitTitle(t.metaTitle),
    description: t.metaDescription,
    alternates: { canonical: `/service-area/${t.slug}` },
  };
}

export default async function TownPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = findTown(slug);
  if (!t) notFound();

  const url = `${site.url}/service-area/${t.slug}`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Service area", item: `${site.url}/service-area` },
      { "@type": "ListItem", position: 3, name: t.name, item: url },
    ],
  };
  const nearby = t.nearby.map(findTown).filter((n) => n !== undefined);

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1180px] px-4 pt-6 text-base text-graphite sm:px-6">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <Link href="/" className="underline-offset-4 hover:underline">
              Home
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li>
            <Link href="/service-area" className="underline-offset-4 hover:underline">
              Service area
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li aria-current="page" className="text-navy">
            {t.name}
          </li>
        </ol>
      </nav>

      <PageHero
        eyebrow={t.eyebrow}
        title={t.h1}
        aside={
          <PhotoSlot
            photo={{ number: t.slug, title: t.name, shoot: "", file: "", ratio: "4/3", src: null, alt: "" }}
            priority
          />
        }
      >
        <p>{t.intro}</p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader title={t.placeTitle} />
          <div className="max-w-[65ch] space-y-5 text-graphite">
            {t.place.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader
            title={t.jobsTitle}
            intro={<p>Plus most other repair and carpentry work. If it&apos;s not listed, ask.</p>}
          />
          <ul className="border-b border-line">
            {t.jobs.map((j) => (
              <li key={j} className="flex gap-3 border-t border-line py-4 text-lg">
                <span aria-hidden="true" className="font-display font-extrabold text-gold-deep">
                  +
                </span>
                <span>{j}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader title="Questions" />
          <div>
            <FaqList faqs={t.faqs} />
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-label text-gold-deep">Related services</p>
                <ul className="mt-2">
                  {t.related.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-label text-gold-deep">Nearby</p>
                <ul className="mt-2">
                  {nearby.map((n) => (
                    <li key={n.slug}>
                      <Link
                        href={`/service-area/${n.slug}`}
                        className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4"
                      >
                        {n.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/service-area" className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
                      All towns
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title={`Got a job in ${t.covers[0]}?`}>Text Rusty a photo and the address.</CtaBand>
    </>
  );
}
