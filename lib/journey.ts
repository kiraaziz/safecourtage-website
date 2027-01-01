import { z } from "zod"

/**
 * How a visitor went through the quote funnel. Pure data + rules — built in the browser,
 * validated by the API and forwarded to the CRM next to the lead.
 */

/** Which quote funnel the visitor used: the site's own, or a paid landing page's. */
export const FUNNEL_ENTRIES = ["site", "lp-mutuelle-sante", "lp-assurance-auto", "lp-per", "lp-emprunteur", "lp-habitation"] as const
export type FunnelEntry = (typeof FUNNEL_ENTRIES)[number]

export const journeySchema = z.object({
  entry: z.enum(FUNNEL_ENTRIES),
  startedAt: z.iso.datetime(),
  /** Questions answered, in the order the visitor completed them. */
  stepsCompleted: z.array(z.string().max(30)).max(30),
  offersViewedAt: z.iso.datetime().optional(),
  /** Times the visitor went back a question: hesitation signal. */
  backClicks: z.number().int().min(0).max(500),
})

export type Journey = z.infer<typeof journeySchema>

/** Seconds between the first question and the submission, or null when the clock looks wrong. */
export function secondsToLead(journey: Journey, submittedAt: Date): number | null {
  const seconds = Math.round((submittedAt.getTime() - Date.parse(journey.startedAt)) / 1000)
  return seconds >= 0 && seconds < 60 * 60 * 24 ? seconds : null
}
