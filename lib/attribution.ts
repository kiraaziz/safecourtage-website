import { z } from "zod"

/**
 * Where a lead came from: Google Ads click ids, UTM tags, landing page and referrer.
 * Pure data + rules — shared by the browser capture, the API validation and the CRM payload.
 */

const shortText = z.string().trim().max(200)

export const attributionSchema = z.object({
  /** Google Ads click id (auto-tagging). Lets the CRM import offline conversions back into Google Ads. */
  gclid: shortText.optional(),
  /** iOS app / web-to-app click ids used by Google Ads when gclid is unavailable. */
  gbraid: shortText.optional(),
  wbraid: shortText.optional(),
  utmSource: shortText.optional(),
  utmMedium: shortText.optional(),
  utmCampaign: shortText.optional(),
  utmTerm: shortText.optional(),
  utmContent: shortText.optional(),
  /** Path + query of the first page seen this visit, e.g. "/mutuelle-sante?gclid=…". */
  landingPage: z.string().trim().max(500).optional(),
  /** Referring origin only (no path), e.g. "https://www.google.com". */
  referrer: z.string().trim().max(200).optional(),
  firstSeenAt: z.iso.datetime().optional(),
})

export type Attribution = z.infer<typeof attributionSchema>

export const LEAD_CHANNELS = ["google-ads", "paid-other", "organic-search", "referral", "direct"] as const
export type LeadChannel = (typeof LEAD_CHANNELS)[number]

export const CHANNEL_LABELS: Record<LeadChannel, string> = {
  "google-ads": "Google Ads",
  "paid-other": "Publicité (autre)",
  "organic-search": "Recherche naturelle",
  referral: "Site référent",
  direct: "Accès direct",
}

const PAID_MEDIUMS = new Set(["cpc", "ppc", "paid", "paidsearch", "paid-search", "display", "paid_social", "paidsocial"])
const SEARCH_ENGINES = ["google.", "bing.", "yahoo.", "duckduckgo.", "qwant.", "ecosia."]

/** Classifies a lead's source with the same rules every time, so the CRM can filter on it. */
export function deriveChannel(attribution: Attribution | undefined): LeadChannel {
  if (!attribution) return "direct"
  const source = attribution.utmSource?.toLowerCase() ?? ""
  const medium = attribution.utmMedium?.toLowerCase() ?? ""

  if (attribution.gclid || attribution.gbraid || attribution.wbraid) return "google-ads"
  if (PAID_MEDIUMS.has(medium)) return source.includes("google") ? "google-ads" : "paid-other"

  const referrer = attribution.referrer?.toLowerCase() ?? ""
  if (referrer && SEARCH_ENGINES.some((engine) => referrer.includes(engine))) return "organic-search"
  if (referrer) return "referral"
  return "direct"
}

/** URL parameter → attribution field. */
export const ATTRIBUTION_PARAMS = {
  gclid: "gclid",
  gbraid: "gbraid",
  wbraid: "wbraid",
  utm_source: "utmSource",
  utm_medium: "utmMedium",
  utm_campaign: "utmCampaign",
  utm_term: "utmTerm",
  utm_content: "utmContent",
} as const satisfies Record<string, keyof Attribution>
