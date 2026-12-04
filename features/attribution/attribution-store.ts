"use client"

import { ATTRIBUTION_PARAMS, type Attribution, attributionSchema } from "@/lib/attribution"

/**
 * Keeps the visit's attribution in sessionStorage: tab-scoped, cleared when the browser
 * closes, never a cookie, and only sent to us when the visitor submits the quote form.
 */
const STORAGE_KEY = "safecourtage:attribution"

function readFromUrl(url: URL): Attribution {
  const found: Record<string, string> = {}
  for (const [param, field] of Object.entries(ATTRIBUTION_PARAMS)) {
    const value = url.searchParams.get(param)
    if (value) found[field] = value
  }
  return found
}

function referrerOrigin(): string | undefined {
  try {
    if (!document.referrer) return undefined
    const origin = new URL(document.referrer).origin
    return origin === window.location.origin ? undefined : origin
  } catch {
    return undefined
  }
}

export function readAttribution(): Attribution | undefined {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return undefined
    const parsed = attributionSchema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : undefined
  } catch {
    return undefined
  }
}

/**
 * Records where this visit came from. First touch wins, except that a new ad click
 * (gclid / UTM in the URL) replaces an older, non-ad source.
 */
export function captureAttribution(): void {
  try {
    const url = new URL(window.location.href)
    const fromUrl = readFromUrl(url)
    const hasCampaign = Object.keys(fromUrl).length > 0
    const existing = readAttribution()
    if (existing && !hasCampaign) return

    const next = attributionSchema.safeParse({
      ...fromUrl,
      landingPage: `${url.pathname}${url.search}`,
      referrer: referrerOrigin(),
      firstSeenAt: new Date().toISOString(),
    })
    if (next.success) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next.data))
  } catch {
    // Storage blocked (private mode, quota): the lead is still sent, just without attribution.
  }
}
