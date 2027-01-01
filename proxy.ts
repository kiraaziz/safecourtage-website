import { type NextRequest, NextResponse } from "next/server"

/**
 * Landing pages under /lp/* are built for paid ad campaigns.
 * They are blocked from organic access with noindex in their metadata.
 * This proxy adds an extra layer: redirect visitors who arrive without
 * any recognised ad tracking param to the equivalent organic page.
 *
 * Params that indicate a paid-ad click:
 *   gclid / gbraid / wbraid — Google Ads auto-tagging (gbraid/wbraid replace gclid on many iOS clicks)
 *   msclkid — Microsoft Ads
 *   utm_source / utm_campaign — manual UTM tagging
 *
 * Google's crawlers are always let through: Ads reviews the landing page without click params,
 * and a redirect there gets ads disapproved. noindex keeps the page out of organic results.
 *
 * To preview a landing page without ad params, append ?preview=1 to the URL.
 */

const LP_ORGANIC_MAP: Record<string, string> = {
  "/lp/mutuelle-sante": "/mutuelle-sante",
  "/lp/assurance-auto": "/assurance_auto",
  "/lp/plan-epargne-retraite": "/plan-epargne-retraite-per",
  "/lp/assurance-emprunteur": "/assurance-emprunteur",
  "/lp/assurance-habitation": "/assurance-habitation",
}

const AD_PARAMS = ["gclid", "gbraid", "wbraid", "msclkid", "utm_source", "utm_campaign", "preview"] as const

/** A landing page's own quote funnel (e.g. /lp/mutuelle-sante/devis): reached from the landing page, so no ad params. */
const LP_FUNNEL = /^\/lp\/[^/]+\/devis\/?$/

const GOOGLE_CRAWLER = /AdsBot-Google|Googlebot|Google-InspectionTool|Mediapartners-Google|Google-Adwords/i

function hasAdParam(url: URL): boolean {
  return AD_PARAMS.some((param) => url.searchParams.has(param))
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!pathname.startsWith("/lp/")) return NextResponse.next()

  if (LP_FUNNEL.test(pathname)) return NextResponse.next()

  if (hasAdParam(request.nextUrl)) return NextResponse.next()

  if (GOOGLE_CRAWLER.test(request.headers.get("user-agent") ?? "")) return NextResponse.next()

  const redirect = LP_ORGANIC_MAP[pathname] ?? "/"
  return NextResponse.redirect(new URL(redirect, request.url), { status: 302 })
}

export const config = {
  matcher: ["/lp/:path*"],
}
