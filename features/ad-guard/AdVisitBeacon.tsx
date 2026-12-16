"use client"

import { useEffect } from "react"
import { readAttribution } from "@/features/attribution/attribution-store"
import { TRACK_EVENT, type TrackEventDetail } from "@/features/analytics/track"
import type { AdVisitReport } from "@/lib/ad-visit"
import { getOrCreateVisitId } from "./visit-store"

const ENDPOINT = "/api/ad-visits"

function send(report: AdVisitReport, useBeacon: boolean): void {
  const body = JSON.stringify(report)
  if (useBeacon && navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "application/json" }))) return
  void fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(
    () => {},
  )
}

/**
 * Click-fraud monitoring for paid landing pages. Reports, without cookies, how each ad visit
 * behaves: time actually on the page, clicks, key presses (never what is typed), scroll depth,
 * funnel steps and the lead, so the CRM can tell real prospects from invalid clicks.
 * Lives in the landing page layout, so one visit spans the landing page and its quote funnel.
 */
export function AdVisitBeacon() {
  useEffect(() => {
    const { visitId, isNew } = getOrCreateVisitId()
    const startedAt = new Date().toISOString()
    let activeMs = 0
    let visibleSince = document.visibilityState === "visible" ? performance.now() : null
    let clicks = 0
    let keyPresses = 0
    let maxScrollPercent = 0
    const events: string[] = []
    let leadReference: string | undefined

    const report = (kind: AdVisitReport["kind"]): AdVisitReport => ({
      visitId,
      kind,
      attribution: readAttribution(),
      page: window.location.pathname.slice(0, 200),
      startedAt,
      activeMs: Math.round(activeMs + (visibleSince === null ? 0 : performance.now() - visibleSince)),
      clicks,
      keyPresses,
      maxScrollPercent,
      events: events.slice(-60),
      leadReference,
      signals: {
        webdriver: navigator.webdriver === true,
        screen: `${window.screen.width}x${window.screen.height}`,
        language: navigator.language.slice(0, 20),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone.slice(0, 60),
      },
    })

    if (isNew) send(report("start"), false)

    const onClick = () => {
      clicks += 1
    }
    const onKey = () => {
      keyPresses += 1
    }
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const percent = scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 100
      if (percent > maxScrollPercent) maxScrollPercent = Math.min(100, percent)
    }
    const onTrack = (event: Event) => {
      const detail = (event as CustomEvent<TrackEventDetail>).detail
      events.push(detail.name)
      if (detail.name === "generate_lead" && typeof detail.params.lead_reference === "string") {
        leadReference = detail.params.lead_reference
        send(report("update"), false)
      }
    }
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (visibleSince !== null) activeMs += performance.now() - visibleSince
        visibleSince = null
        send(report("update"), true)
      } else {
        visibleSince = performance.now()
      }
    }

    document.addEventListener("click", onClick, { capture: true })
    document.addEventListener("keydown", onKey, { capture: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener(TRACK_EVENT, onTrack)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      document.removeEventListener("click", onClick, { capture: true })
      document.removeEventListener("keydown", onKey, { capture: true })
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener(TRACK_EVENT, onTrack)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return null
}
