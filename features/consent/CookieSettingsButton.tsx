"use client"

import type { ComponentProps } from "react"
import { openConsentPreferences } from "./consent-store"

/** Reopens the cookie preferences from anywhere (footer, /cookies page). */
export function CookieSettingsButton({ children = "Gestion des cookies", ...props }: ComponentProps<"button">) {
  return (
    <button type="button" {...props} onClick={openConsentPreferences}>
      {children}
    </button>
  )
}
