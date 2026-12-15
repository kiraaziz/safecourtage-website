import { NextResponse, type NextRequest } from "next/server"

/**
 * Landing pages under /lp/* are built for paid ad campaigns.
 * They are blocked from organic access with noindex in their metadata.
 * This proxy adds an extra layer: redirect visitors who arrive without
 * any recognised ad tracking param to the equivalent organic page.
 *
 * Params that indicate a paid-ad click:
 *   gclid  — Google Ads auto-tagging
 *   msclkid — Microsoft Ads
 *   utm_source — manual UTM tagging
 *   utm_campaign — manual UTM tagging
 *
 * To preview a landing page without ad params, append ?preview=1 to the URL.
 */

const LP_ORGANIC_MAP: Record<string, string> = {
  "/lp/mutuelle-sante": "/mutuelle-sante",
}

function hasAdParam(url: URL): boolean {
  return (
    url.searchParams.has("gclid") ||
    url.searchParams.has("msclkid") ||
    url.searchParams.has("utm_source") ||
    url.searchParams.has("utm_campaign") ||
    url.searchParams.has("preview")
  )
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!pathname.startsWith("/lp/")) return NextResponse.next()

  if (hasAdParam(request.nextUrl)) return NextResponse.next()

  const redirect = LP_ORGANIC_MAP[pathname] ?? "/"
  return NextResponse.redirect(new URL(redirect, request.url), { status: 302 })
}

export const config = {
  matcher: ["/lp/:path*"],
}
