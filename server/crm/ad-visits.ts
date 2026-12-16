import "server-only"

import { z } from "zod"
import type { AdVisitReport } from "@/lib/ad-visit"
import { deriveChannel, type LeadChannel } from "@/lib/attribution"
import type { DeviceType } from "@/server/security/request-info"

const envSchema = z.object({
  CRM_AD_VISITS_ENDPOINT: z.url().optional(),
  CRM_API_KEY: z.string().min(1).optional(),
})

/** What the CRM's "Surveillance Google Ads" module receives for each ad visit report. */
export type CrmAdVisitPayload = AdVisitReport & {
  source: "safecourtage-web"
  receivedAt: string
  channel: LeadChannel
  /** Added server-side. Personal data: the CRM must delete it after a short period (e.g. 30 days). */
  ip: string
  userAgent: string
  device: DeviceType
  /** Server-side red flags; the CRM combines them with its own per-IP rules. */
  suspicion: string[]
}

export function buildAdVisitPayload(
  report: AdVisitReport,
  client: { ip: string; userAgent: string; device: DeviceType },
  now = new Date(),
): CrmAdVisitPayload {
  const suspicion: string[] = []
  if (client.device === "bot") suspicion.push("bot-user-agent")
  if (report.signals.webdriver) suspicion.push("automated-browser")
  if (report.kind === "update" && report.activeMs < 3_000 && report.clicks === 0 && report.maxScrollPercent < 10) {
    suspicion.push("bounce-no-interaction")
  }
  if (!report.attribution?.gclid && !report.attribution?.gbraid && !report.attribution?.wbraid) {
    suspicion.push("no-click-id")
  }
  return {
    ...report,
    source: "safecourtage-web",
    receivedAt: now.toISOString(),
    channel: deriveChannel(report.attribution),
    ...client,
    suspicion,
  }
}

/** Sends one report to the CRM. Never throws: monitoring must never break the visitor's page. */
export async function forwardAdVisit(payload: CrmAdVisitPayload): Promise<void> {
  const env = envSchema.safeParse({
    CRM_AD_VISITS_ENDPOINT: process.env.CRM_AD_VISITS_ENDPOINT || undefined,
    CRM_API_KEY: process.env.CRM_API_KEY || undefined,
  })
  if (!env.success) {
    console.error("[ad-visits] invalid configuration:", env.error.message)
    return
  }
  if (!env.data.CRM_AD_VISITS_ENDPOINT) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[ad-visits] CRM_AD_VISITS_ENDPOINT not set — report not forwarded (dev mode).", {
        visitId: payload.visitId,
        kind: payload.kind,
        activeMs: payload.activeMs,
        clicks: payload.clicks,
        events: payload.events,
        leadReference: payload.leadReference,
        suspicion: payload.suspicion,
      })
    }
    return
  }
  try {
    const response = await fetch(env.data.CRM_AD_VISITS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(env.data.CRM_API_KEY ? { Authorization: `Bearer ${env.data.CRM_API_KEY}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5_000),
      cache: "no-store",
    })
    if (!response.ok) console.error("[ad-visits] CRM responded with", response.status, { visitId: payload.visitId })
  } catch (error) {
    console.error("[ad-visits] forwarding failed:", error instanceof Error ? error.message : error)
  }
}
