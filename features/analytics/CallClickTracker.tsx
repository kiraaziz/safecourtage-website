"use client"

import { useEffect } from "react"
import { trackEvent } from "./track"

/** Counts taps on any phone link of the page (calls are leads too). */
export function CallClickTracker({ entry }: { entry: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (!target.closest('a[href^="tel:"]')) return
      trackEvent("click_to_call", { funnel_entry: entry, page_path: window.location.pathname })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [entry])
  return null
}
