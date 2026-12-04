"use client"

import Link from "next/link"
import { Phone } from "lucide-react"
import { useEffect, useState } from "react"
import { SITE } from "@/lib/site"
import { HERO_PICKER_ID } from "../types"

/** Mobile-only floating bar (call + quote) that appears once the hero picker has scrolled out of view. */
export function StickyCta({ href, label }: { href: string; label: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = document.getElementById(HERO_PICKER_ID)
    if (!target) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry ? !entry.isIntersecting : false))
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-3 z-40 flex items-center gap-2 rounded-full bg-navy p-2 shadow-[0_16px_32px_-12px_rgb(42_16_82/0.6)] transition-transform duration-300 motion-reduce:transition-none lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-[150%]"
      }`}
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={SITE.phone.href}
        aria-label="Appeler un conseiller"
        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-navy-soft text-white"
      >
        <Phone className="size-5" aria-hidden="true" />
      </a>
      <Link
        href={href}
        className="flex h-14 flex-1 items-center justify-center rounded-full bg-sun text-base font-extrabold text-navy transition-colors hover:bg-[#ffa726]"
      >
        {label}
      </Link>
    </div>
  )
}
