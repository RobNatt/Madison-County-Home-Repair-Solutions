import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";

// nav already omits the Rentals page when site.features.rentals is false.
export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((item) => ({
    url: `${site.url}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
