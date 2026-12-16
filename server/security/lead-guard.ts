import "server-only"

import { type Journey, secondsToLead } from "@/lib/journey"
import { SlidingWindowCounter } from "./rate-limit"
import { isBotUserAgent } from "./request-info"

/**
 * Quote-form protection. Hard limits only stop obvious floods (a real prospect sends one or
 * two requests); everything else is flagged for the CRM instead of blocked, so a genuine
 * lead sharing an office or mobile-carrier IP is never lost.
 */
const LIMITS = [
  { counter: new SlidingWindowCounter(10 * 60 * 1000), max: 5 },
  { counter: new SlidingWindowCounter(24 * 60 * 60 * 1000), max: 15 },
] as const
const dayCounter = LIMITS[1].counter

/** A human needs more than this to answer the questions and type their details. */
const MIN_SECONDS_TO_LEAD = 15

export type LeadGuardResult = { allowed: false } | { allowed: true; riskSignals: string[] }

export function checkLead(
  client: { ip: string; userAgent: string },
  journey: Journey | undefined,
  isFollowUp: boolean,
  now = new Date(),
): LeadGuardResult {
  const earlierToday = dayCounter.count(client.ip, now.getTime())
  for (const { counter, max } of LIMITS) {
    if (counter.hit(client.ip, now.getTime()) > max) return { allowed: false }
  }

  const riskSignals: string[] = []
  if (isBotUserAgent(client.userAgent)) riskSignals.push("bot-user-agent")
  // The plan choice resends the same lead: not a repeat.
  if (!isFollowUp && earlierToday >= 2) riskSignals.push("repeat-ip")
  if (!journey) {
    riskSignals.push("no-journey")
  } else {
    const seconds = secondsToLead(journey, now)
    if (seconds !== null && seconds < MIN_SECONDS_TO_LEAD) riskSignals.push("fast-submit")
  }
  return { allowed: true, riskSignals }
}
