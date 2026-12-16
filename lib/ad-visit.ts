import { z } from "zod"
import { attributionSchema } from "@/lib/attribution"

/**
 * One visit of a paid landing page, reported by the browser for click-fraud monitoring.
 * Pure data + rules — shared by the browser beacon, the API and the CRM forwarding.
 * The browser never sends personal data here: IP and user agent are added server-side.
 */

export const VISIT_ID_PATTERN = /^V-[A-Z0-9]{6,14}-[A-Z0-9]{4}$/

export const visitIdSchema = z.string().regex(VISIT_ID_PATTERN)

const count = z.number().int().min(0).max(100_000)

export const adVisitReportSchema = z.object({
  visitId: visitIdSchema,
  /** `start` = first page of the visit; `update` = activity so far (sent when the page is hidden or left). */
  kind: z.enum(["start", "update"]),
  attribution: attributionSchema.optional(),
  /** Page the report was sent from (path only, no query). */
  page: z.string().max(200),
  startedAt: z.iso.datetime(),
  /** Time the page was actually visible, in milliseconds. */
  activeMs: count.max(86_400_000),
  clicks: count,
  keyPresses: count,
  /** Deepest scroll reached on the landing page, 0–100. */
  maxScrollPercent: z.number().int().min(0).max(100),
  /** Funnel events reached, in order (quote_start, quote_offers_view, generate_lead…). */
  events: z.array(z.string().max(40)).max(60),
  /** Lead reference, once the visitor sent a quote request. */
  leadReference: z.string().max(40).optional(),
  /** Browser signals that often mean automation. */
  signals: z.object({
    webdriver: z.boolean(),
    screen: z.string().max(20),
    language: z.string().max(20),
    timezone: z.string().max(60),
  }),
})

export type AdVisitReport = z.infer<typeof adVisitReportSchema>
