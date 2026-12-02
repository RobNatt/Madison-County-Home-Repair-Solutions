import type { MetadataRoute } from "next";
import { PLACEHOLDERS, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // While placeholders remain (fake phone number etc.), keep the whole site out of search.
  if (PLACEHOLDERS.length > 0) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` };
}
