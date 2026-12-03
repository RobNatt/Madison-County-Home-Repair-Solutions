import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { subPages } from "@/lib/pages";
import { townPages } from "@/lib/towns";
import { nav, site } from "@/lib/site";

/** Extra pages not in the main nav. */
const extra = ["/service-area", "/faq", "/request-a-job", "/guides", "/privacy", "/terms"];

// nav already omits the Rentals page when site.features.rentals is false; its sub-pages follow the same switch.
export default function sitemap(): MetadataRoute.Sitemap {
  const subs = subPages
    .filter((p) => p.hub !== "rentals-second-homes" || site.features.rentals)
    .map((p) => `/${p.hub}/${p.slug}`);
  const guidePages = guides.map((g) => `/guides/${g.slug}`);
  const towns = townPages.map((t) => `/service-area/${t.slug}`);
  return [...nav.map((n) => n.href), ...subs, ...extra, ...towns, ...guidePages].map((href) => ({
    url: `${site.url}${href === "/" ? "" : href}`,
    changeFrequency: "monthly" as const,
    priority: href === "/" ? 1 : 0.8,
  }));
}
