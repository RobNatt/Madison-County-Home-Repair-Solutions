import Link from "next/link";
import { CtaBand } from "./CtaBand";
import { FaqList } from "./FaqList";
import { PageHero } from "./PageHero";
import { PhTag } from "./Placeholder";
import { PhotoSlot } from "./PhotoSlot";
import { SectionHeader } from "./SectionHeader";
import { hubLabels, type SubPage } from "@/lib/pages";
import { site } from "@/lib/site";

/** One service or rental sub-page, built from an entry in lib/pages.ts. */
export function SubPageView({ page }: { page: SubPage }) {
  const hubHref = `/${page.hub}`;
  const path = `${hubHref}/${page.slug}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: hubLabels[page.hub], item: `${site.url}${hubHref}` },
      { "@type": "ListItem", position: 3, name: page.name, item: `${site.url}${path}` },
    ],
  };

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
            <Link href={hubHref} className="underline-offset-4 hover:underline">
              {hubLabels[page.hub]}
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li aria-current="page" className="text-navy">
            {page.name}
          </li>
        </ol>
      </nav>

      <PageHero eyebrow={page.eyebrow} title={page.h1} aside={<PhotoSlot photo={page.photo} priority />}>
        <p>{page.intro}</p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader
            title={page.listTitle}
            intro={
              <>
                <p>{page.listIntro}</p>
                {page.confirm && (
                  <p className="mt-4">
                    <PhTag>List to confirm with Rusty</PhTag>
                  </p>
                )}
              </>
            }
          />
          <ul className="grid self-center sm:grid-cols-2 sm:gap-x-8">
            {page.items.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line py-4">
                <span aria-hidden="true" className="font-display font-extrabold text-gold-deep">
                  +
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.extra && (
        <section className="border-t border-line py-[72px] lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <h2 className="text-h2 max-w-[30ch]">{page.extra.title}</h2>
            <div className="mt-6 max-w-[65ch] space-y-4 text-graphite">
              {page.extra.paras?.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            {page.extra.steps && (
              <ol className="mt-6 max-w-[65ch] space-y-4">
                {page.extra.steps.map((s, i) => (
                  <li key={s.slice(0, 40)} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                    <span className="font-display text-2xl font-extrabold text-gold-deep">{i + 1}</span>
                    <span className="text-graphite">{s}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      )}

      <section className="border-y border-line bg-card py-[72px] lg:py-28">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <SectionHeader eyebrow="Around the valley" title={page.localTitle} />
          <div className="mt-6 grid max-w-[65ch] gap-4 text-graphite lg:max-w-none lg:grid-cols-2 lg:gap-12">
            {page.local.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <SectionHeader eyebrow="Questions" title="Good to know" />
            <FaqList faqs={page.faqs} className="mt-8" />
          </div>
          <aside className="self-start rounded-md border border-line bg-card p-6">
            <p className="text-label text-gold-deep">Related work</p>
            <ul className="mt-3">
              {page.related.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-area" className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
                  Towns Rusty works in
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand title={page.ctaTitle}>{page.ctaText}</CtaBand>
    </>
  );
}

/** Links from a hub page to its sub-pages. */
export function SubPageLinks({ title, pages }: { title: string; pages: SubPage[] }) {
  if (pages.length === 0) return null;
  return (
    <section className="border-t border-line py-[72px] lg:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <SectionHeader title={title} />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pages.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${p.hub}/${p.slug}`}
                className="block h-full rounded-md border border-line bg-card p-5 transition-colors hover:border-gold"
              >
                <span className="font-display text-lg font-bold text-navy">{p.name}</span>
                <span className="mt-2 block text-base text-graphite">{p.card}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
