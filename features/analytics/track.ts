"use client"

/** In-page event mirrored from every `trackEvent` call. */
export const TRACK_EVENT = "sc:track"
export type TrackEventDetail = { name: string; params: Record<string, string | number | boolean> }

/**
 * Sends an event to the Google tag (Analytics + Google Ads). Consent Mode decides what
 * Google may store; without the tag (local dev, blocked script) this does nothing.
 */
export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}): void {
  window.gtag?.("event", name, params)
  // Also broadcast in the page, whatever the consent: the ad-visit monitor counts funnel steps from it.
  window.dispatchEvent(new CustomEvent<TrackEventDetail>(TRACK_EVENT, { detail: { name, params } }))
}

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL

/**
 * Google Ads "lead" conversion, sent straight to Ads when a conversion label is configured.
 * `transaction_id` = lead reference, so a resubmission never counts twice.
 */
export function trackAdsLeadConversion(reference: string): void {
  if (!ADS_ID || !ADS_LEAD_LABEL) return
  window.gtag?.("event", "conversion", { send_to: `${ADS_ID}/${ADS_LEAD_LABEL}`, transaction_id: reference })
}
