import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubPageView } from "@/components/SubPageView";
import { findSubPage, subPagesFor, type Hub } from "@/lib/pages";
import { site, fitTitle } from "@/lib/site";

const HUB: Hub = "rentals-second-homes";

export const dynamicParams = false;

export function generateStaticParams() {
  return subPagesFor(HUB).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findSubPage(HUB, slug);
  if (!page) return {};
  return {
    title: fitTitle(page.metaTitle),
    description: page.metaDescription,
    alternates: { canonical: `/${HUB}/${page.slug}` },
    ...(page.hub === "rentals-second-homes" && !site.features.rentals ? { robots: { index: false } } : {}),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = findSubPage(HUB, slug);
  if (!page) notFound();
  if (!site.features.rentals) notFound();
  return <SubPageView page={page} />;
}
