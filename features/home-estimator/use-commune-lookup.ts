"use client"

import { useEffect, useState } from "react"
import { z } from "zod"

/** Towns of a postal code, from the French government's public geo API (no key, CORS open). */
const communesSchema = z.array(z.object({ nom: z.string().min(1).max(80) })).max(100)

export type CommuneLookup =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "found"; names: string[] }
  | { status: "none" }
  /** Network or API failure: the visitor can still go on with the postal code alone. */
  | { status: "error" }

/** Looks the towns up once the postal code has 5 digits. */
export function useCommuneLookup(postalCode: string): CommuneLookup {
  const [lookup, setLookup] = useState<CommuneLookup>({ status: "idle" })

  useEffect(() => {
    if (!/^\d{5}$/.test(postalCode)) {
      setLookup({ status: "idle" })
      return
    }
    const controller = new AbortController()
    setLookup({ status: "loading" })
    fetch(`https://geo.api.gouv.fr/communes?codePostal=${postalCode}&fields=nom&format=json`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((json: unknown) => {
        const parsed = communesSchema.safeParse(json)
        if (!parsed.success) return setLookup({ status: "error" })
        const names = [...new Set(parsed.data.map((commune) => commune.nom))].sort((a, b) => a.localeCompare(b, "fr"))
        setLookup(names.length > 0 ? { status: "found", names } : { status: "none" })
      })
      .catch(() => {
        if (!controller.signal.aborted) setLookup({ status: "error" })
      })
    return () => controller.abort()
  }, [postalCode])

  return lookup
}
