import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { findGuide, guides } from "@/lib/guides";
import { site, fitTitle } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = findGuide(slug);
  if (!g) return {};
  return {
    title: fitTitle(g.metaTitle),
    description: g.metaDescription,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.metaTitle, description: g.metaDescription },
  };
}

const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = findGuide(slug);
  if (!g) notFound();

  const url = `${site.url}/guides/${g.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.metaDescription,
      dateModified: g.updated,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: site.name, url: site.url },
      publisher: { "@id": `${site.url}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <article className="mx-auto max-w-[760px] px-4 py-14 sm:px-6 lg:py-20">
        <nav aria-label="Breadcrumb" className="text-base text-graphite">
          <Link href="/" className="underline-offset-4 hover:underline">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/guides" className="underline-offset-4 hover:underline">
            Guides
          </Link>
        </nav>
        <span aria-hidden="true" className="mt-8 mb-4 block h-1 w-12 bg-gold" />
        <h1 className="text-h1">{g.title}</h1>
        <p className="mt-3 text-base text-graphite">
          Updated <time dateTime={g.updated}>{fmt(g.updated)}</time> · {site.name}
        </p>
        {g.answer && (
          <div className="mt-6 rounded-md border-l-4 border-gold bg-card p-5">
            <p className="text-label text-gold-deep">The short answer</p>
            <p className="mt-2 text-lg text-navy">{g.answer}</p>
          </div>
        )}
        <p className="mt-6 text-lg text-graphite">{g.intro}</p>

        {g.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-h2">{s.h}</h2>
            {s.paras?.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 text-graphite">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-4">
                {s.list.map((li) => (
                  <li key={li} className="flex gap-3 border-b border-line py-3">
                    <span aria-hidden="true" className="font-display font-extrabold text-gold-deep">
                      +
                    </span>
                    <span>{li}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="text-h2">Questions</h2>
          <FaqList faqs={g.faqs} className="mt-6" />
        </section>

        <aside className="mt-12 rounded-md border border-line bg-card p-6">
          <p className="text-label text-gold-deep">Related</p>
          <ul className="mt-3">
            {g.related.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/guides" className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
                All guides
              </Link>
            </li>
          </ul>
        </aside>
      </article>

      <CtaBand />
    </>
  );
}
