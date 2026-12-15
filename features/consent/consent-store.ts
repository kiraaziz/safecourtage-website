import { z } from "zod"

export const CONSENT_COOKIE = "sc_consent"
/** CNIL: a consent (or refusal) is remembered for at most 13 months. */
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 395

const OPEN_EVENT = "sc:open-consent"

const storedConsentSchema = z.object({
  v: z.literal(1),
  analytics: z.boolean(),
  ads: z.boolean(),
  at: z.number(),
})

export type StoredConsent = z.infer<typeof storedConsentSchema>
export type ConsentChoices = Pick<StoredConsent, "analytics" | "ads">

type ConsentValue = "granted" | "denied"
type GtagConsentParams = {
  ad_storage: ConsentValue
  ad_user_data: ConsentValue
  ad_personalization: ConsentValue
  analytics_storage: ConsentValue
}

interface Gtag {
  (command: "consent", action: "update", params: GtagConsentParams): void
  (command: "event", eventName: string, params?: Record<string, string | number | boolean>): void
}

declare global {
  interface Window {
    gtag?: Gtag
  }
}

export function readConsent(): StoredConsent | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))
  if (!match?.[1]) return null
  try {
    const parsed = storedConsentSchema.safeParse(JSON.parse(decodeURIComponent(match[1])))
    return parsed.success ? parsed.data : null
  } catch {
    return null
  }
}

export function saveConsent(choices: ConsentChoices): void {
  const value: StoredConsent = { v: 1, ...choices, at: Date.now() }
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  // biome-ignore lint/suspicious/noDocumentCookie: the inline Consent Mode bootstrap reads this cookie synchronously before hydration
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`
  window.gtag?.("consent", "update", toGtagParams(choices))
}

export function toGtagParams({ analytics, ads }: ConsentChoices): GtagConsentParams {
  const adValue: ConsentValue = ads ? "granted" : "denied"
  return {
    ad_storage: adValue,
    ad_user_data: adValue,
    ad_personalization: adValue,
    analytics_storage: analytics ? "granted" : "denied",
  }
}

export function openConsentPreferences(): void {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

export function onOpenConsentPreferences(handler: () => void): () => void {
  window.addEventListener(OPEN_EVENT, handler)
  return () => window.removeEventListener(OPEN_EVENT, handler)
}
