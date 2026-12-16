"use client"

import { visitIdSchema } from "@/lib/ad-visit"

/** Tab-scoped id of the current ad visit (sessionStorage, never a cookie). */
const STORAGE_KEY = "safecourtage:ad-visit"

function newVisitId(): string {
  return `V-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`
}

export function readVisitId(): string | undefined {
  try {
    const parsed = visitIdSchema.safeParse(sessionStorage.getItem(STORAGE_KEY))
    return parsed.success ? parsed.data : undefined
  } catch {
    return undefined
  }
}

/** Returns the visit id, creating it on the first page; `isNew` tells the caller to report the visit's start. */
export function getOrCreateVisitId(): { visitId: string; isNew: boolean } {
  const existing = readVisitId()
  if (existing) return { visitId: existing, isNew: false }
  const visitId = newVisitId()
  try {
    sessionStorage.setItem(STORAGE_KEY, visitId)
  } catch {
    // Storage blocked: the visit is still reported, just not linked across pages.
  }
  return { visitId, isNew: true }
}
