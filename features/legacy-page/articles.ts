import { pages } from "@/lib/data/pages"

/**
 * Entries of `pages` served at `/<id>` as articles, with their search-result title (the
 * on-page headline is too long for one). The other entries have a dedicated product page
 * (e.g. /mutuelle-sante) and only reuse this data for content.
 */
const ARTICLE_TITLES: Record<string, string> = {
  "comment-opter-pour-une-assurance-assurance-voyage": "Assurance voyage : comparez les offres",
}

export const ARTICLES = pages
  .filter((page) => page.id in ARTICLE_TITLES)
  .map((page) => ({ ...page, seoTitle: ARTICLE_TITLES[page.id] ?? page.title }))

export function findArticle(id: string) {
  return ARTICLES.find((page) => page.id === id)
}
