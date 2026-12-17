import type { MetadataRoute } from "next"
import { ARTICLES } from "@/features/legacy-page/articles"
import { SITEMAP_PATHS } from "@/lib/seo"
import { SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    priority,
  })
  return [
    ...SITEMAP_PATHS.main.map((path) => entry(path, path === "/" ? 1 : 0.9)),
    ...SITEMAP_PATHS.products.map((path) => entry(path, 0.8)),
    ...ARTICLES.map((page) => entry(`/${page.id}`, 0.6)),
    ...SITEMAP_PATHS.other.map((path) => entry(path, 0.3)),
  ]
}
