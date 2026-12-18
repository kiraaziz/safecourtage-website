"use client"

import { z } from "zod"
import { readVisitId } from "@/features/ad-guard/visit-store"
import { readAttribution } from "@/features/attribution/attribution-store"
import type { OfferId } from "@/lib/fake-comparator"
import type { Journey } from "@/lib/journey"
import { type FollowUp, type LeadApiResponse, type LeadPayloadInput, leadSubmissionBaseSchema } from "@/lib/quote/schema"

/**
 * Hand-off between the funnel and `/devis/resultats`.
 * Stored in sessionStorage (tab-scoped, same-origin) so no personal data ends up in the URL.
 */

const STORAGE_KEY = "safecourtage:quote-result"

const storedResultSchema = z.object({
  reference: z.string().min(1),
  payload: leadSubmissionBaseSchema.pick({ lead: true, quoteRequest: true }),
})
export type StoredQuoteResult = z.infer<typeof storedResultSchema>

export function saveQuoteResult(result: { reference: string; payload: LeadPayloadInput }): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result))
  } catch {
    // Storage unavailable (private mode quota…): results page will send the visitor back to the funnel.
  }
}

export function readQuoteResult(): StoredQuoteResult | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = storedResultSchema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : null
  } catch {
    return null
  }
}

function isLeadApiResponse(value: unknown): value is LeadApiResponse {
  if (typeof value !== "object" || value === null || !("status" in value)) return false
  if (value.status === "success") {
    if (!("reference" in value) || typeof value.reference !== "string") return false
    return !("emailSent" in value) || value.emailSent === undefined || typeof value.emailSent === "boolean"
  }
  if (value.status === "error") return "message" in value && typeof value.message === "string"
  return false
}

export type PostLeadResult =
  | { status: "success"; reference: string; emailSent?: boolean }
  | { status: "error"; message: string }

export async function postLead(
  payload: LeadPayloadInput,
  options: { selectedPlanId?: OfferId; followUp?: FollowUp; reference?: string; website?: string; journey?: Journey } = {},
): Promise<PostLeadResult> {
  try {
    const response = await fetch("/api/crm/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, ...options, attribution: readAttribution(), visitId: readVisitId() }),
    })
    const json: unknown = await response.json().catch(() => null)
    if (isLeadApiResponse(json)) {
      return json.status === "success"
        ? { status: "success", reference: json.reference, emailSent: json.emailSent }
        : { status: "error", message: json.message }
    }
    return { status: "error", message: "Une erreur est survenue." }
  } catch {
    return { status: "error", message: "Connexion impossible. Vérifiez votre réseau et réessayez." }
  }
}
