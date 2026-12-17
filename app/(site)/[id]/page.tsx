import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ARTICLES, findArticle } from "@/features/legacy-page/articles"
import { LegacyPage } from "@/features/legacy-page/LegacyPage"
import { pageMetadata } from "@/lib/seo"

// Any other URL at this level is a 404 instead of a server render.
export const dynamicParams = false

export function generateStaticParams(): { id: string }[] {
  return ARTICLES.map((page) => ({ id: page.id }))
}

export async function generateMetadata({ params }: PageProps<"/[id]">): Promise<Metadata> {
  const page = findArticle((await params).id)
  return page ? pageMetadata(`/${page.id}`, { title: page.seoTitle, description: page.points.join(" ") }) : {}
}

export default async function ArticlePage({ params }: PageProps<"/[id]">) {
  const page = findArticle((await params).id)
  if (!page) notFound()
  return <LegacyPage page={page} />
}
