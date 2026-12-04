"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { HERO_PICKER_ID } from "../types"

/** Mobile-only bar that appears once the hero picker has scrolled out of view. */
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
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <Link
        href={href}
        tabIndex={visible ? undefined : -1}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-cta text-base font-semibold text-cta-foreground transition-colors hover:bg-cta-hover"
      >
        {label}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  )
}
