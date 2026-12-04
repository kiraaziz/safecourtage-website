"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"
import { captureAttribution } from "./attribution-store"

/** Renders nothing; records the visit's source (Google Ads click, UTM tags) on every page. */
export function AttributionCapture() {
  const pathname = usePathname()
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run on every client-side navigation, where a new ad URL may arrive
  useEffect(() => {
    captureAttribution()
  }, [pathname])
  return null
}
