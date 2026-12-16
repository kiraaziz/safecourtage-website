import { after } from "next/server"
import { adVisitReportSchema } from "@/lib/ad-visit"
import { buildAdVisitPayload, forwardAdVisit } from "@/server/crm/ad-visits"
import { SlidingWindowCounter } from "@/server/security/rate-limit"
import { requestInfo } from "@/server/security/request-info"

const MAX_BODY_BYTES = 8_000
/** A real visit sends a handful of reports; this cap stops one IP from flooding the CRM. */
const MAX_REPORTS_PER_IP = 60
const reportsPerIp = new SlidingWindowCounter(10 * 60 * 1000)

/**
 * Ad-visit reports from the landing pages' beacon (click-fraud monitoring).
 * Always answers 204: the page never waits on it and a bot learns nothing from the reply.
 */
export async function POST(request: Request): Promise<Response> {
  const noContent = new Response(null, { status: 204 })
  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) return noContent

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return noContent
  }
  const parsed = adVisitReportSchema.safeParse(body)
  if (!parsed.success) return noContent

  const client = requestInfo(request.headers)
  if (reportsPerIp.hit(client.ip) > MAX_REPORTS_PER_IP) return noContent

  const payload = buildAdVisitPayload(parsed.data, client)
  after(() => forwardAdVisit(payload))
  return noContent
}
