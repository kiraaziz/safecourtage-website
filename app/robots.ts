import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // API routes, the paid-ads landing pages and per-visitor results have no place in search.
      // Google's ad review crawler (AdsBot) ignores `*` rules, so ads are still checked.
      disallow: ["/api/", "/lp/", "/devis/resultats"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
