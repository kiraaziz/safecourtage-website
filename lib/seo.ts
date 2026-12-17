import type { Metadata } from "next"
import { SITE } from "@/lib/site"

type OpenGraph = NonNullable<Metadata["openGraph"]>

/**
 * Open Graph fields every page shares. Next.js replaces a parent's `openGraph` object rather
 * than merging it, so a page that sets its own title must spread these back in.
 */
export const BASE_OPEN_GRAPH = {
  type: "website",
  locale: "fr_FR",
  siteName: SITE.name,
  images: [{ url: "/brand/safe-courtage-logo.png", alt: SITE.name }],
} satisfies OpenGraph

/** Metadata for an indexable page: title, description, canonical URL and matching social preview. */
export function pageMetadata(path: string, { title, description }: { title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...BASE_OPEN_GRAPH, title: `${title} | ${SITE.name}`, description, url: path },
  }
}

/** Pages listed in the sitemap, most important first. Ad landing pages (/lp) stay out on purpose. */
export const SITEMAP_PATHS = {
  main: ["/", "/devis", "/mutuelle-sante", "/mutuelle-senior", "/assurances"],
  products: [
    "/assurance_auto",
    "/assurance-habitation",
    "/assurance-emprunteur",
    "/assurance-prevoyance",
    "/assurance-obseques",
    "/assurance-accident-de-la-vie",
    "/assurance-ijh",
    "/assurance_animaux",
    "/assurance_juridique",
    "/assurance-moto",
    "/assurance-scooter",
    "/assurance-vehicule-pro",
    "/assurance-camping-car",
    "/assurance-caravane",
    "/assurance-taxi",
    "/assurance-vtc-france",
    "/assurance-temporaire-auto",
    "/assurance-trottinette-en-france",
    "/assurance-vehicule-sans-permis",
    "/assurance-velo-en-france",
    "/mutuelle-collective",
    "/prevoyance-entreprise",
    "/prevoyance-tns",
    "/plan-epargne-retraite-per",
  ],
  other: ["/blog", "/a-propos", "/contact", "/mentions-legales", "/cookies"],
} as const
