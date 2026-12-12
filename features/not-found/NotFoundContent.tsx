"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Phone, ArrowLeft, Home } from "lucide-react"
import { SITE } from "@/lib/site"

function isOpenNow(): boolean {
  try {
    const now = new Date()
    const wd = new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Paris",
      weekday: "short",
    }).format(now)
    const hour = parseInt(
      new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Europe/Paris",
        hour: "2-digit",
        hour12: false,
      }).format(now),
      10,
    )
    return !["Sat", "Sun"].includes(wd) && hour >= 8 && hour < 18
  } catch {
    return false
  }
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gtag?: (...args: any[]) => void
  }
}

export function NotFoundContent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(isOpenNow())
    window.gtag?.("event", "page_404", { page_path: window.location.pathname })
  }, [])

  const handleCallClick = () => {
    window.gtag?.("event", "click_to_call", {
      page_path: window.location.pathname,
    })
  }

  return (
    <section className="relative flex min-h-[calc(100vh-280px)] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
      {/* Background "404" watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      >
        <span
          className="font-display leading-none font-black text-[28vw] sm:text-[22vw] lg:text-[18vw]"
          style={{ color: "var(--brand-violet)", opacity: 0.05 }}
        >
          404
        </span>
      </div>

      {/* SVG Illustration */}
      <div className="relative z-10 mb-8 sm:mb-10">
        <style>{`
          @keyframes sc-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
          @keyframes sc-wobble { 0%,100%{transform:rotate(-6deg)} 50%{transform:rotate(6deg)} }
          @keyframes sc-spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
          @keyframes sc-pulse { 0%,100%{opacity:0.3} 50%{opacity:0.7} }
          @media (prefers-reduced-motion:reduce) {
            .sc-float,.sc-wobble,.sc-spin-slow,.sc-pulse { animation:none!important }
          }
          .sc-float { animation:sc-float 4s ease-in-out infinite }
          .sc-wobble { animation:sc-wobble 3s ease-in-out infinite; transform-origin:285px 85px }
          .sc-spin-slow { animation:sc-spin-slow 20s linear infinite; transform-origin:160px 150px }
          .sc-pulse { animation:sc-pulse 2.5s ease-in-out infinite }
        `}</style>

        <svg
          viewBox="0 0 360 290"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto w-64 sm:w-72 lg:w-80"
          aria-hidden="true"
        >
          {/* Rotating decorative ring */}
          <circle
            cx="160"
            cy="150"
            r="110"
            stroke="var(--brand-lavender-strong)"
            strokeWidth="1.5"
            strokeDasharray="8 6"
            className="sc-spin-slow"
          />

          {/* Shield group – gentle float */}
          <g className="sc-float">
            {/* Shield body left */}
            <path
              d="M120 50 L64 72 L64 136 C64 176 120 215 120 215 C120 215 155 193 168 170"
              fill="var(--brand-lavender)"
              stroke="var(--brand-violet)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Shield body right (displaced — cracked) */}
            <path
              d="M124 50 L180 72 L180 130 C180 158 160 180 140 194"
              fill="var(--brand-lavender-strong)"
              stroke="var(--brand-violet)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Crack */}
            <path
              d="M118 70 L130 110 L112 148 L132 190"
              stroke="var(--brand-violet)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Inner shield star mark */}
            <path
              d="M148 125 L152 135 L163 135 L154 141 L157 152 L148 146 L139 152 L142 141 L133 135 L144 135 Z"
              fill="var(--brand-violet)"
              opacity="0.35"
            />
            {/* Crack gap highlight */}
            <line
              x1="122"
              y1="68"
              x2="126"
              y2="52"
              stroke="var(--brand-lavender-strong)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Magnifying glass – gentle wobble */}
          <g className="sc-wobble">
            {/* Glass circle */}
            <circle cx="285" cy="85" r="40" fill="var(--brand-lavender)" stroke="var(--brand-violet)" strokeWidth="3.5" />
            {/* Inner glass shine */}
            <circle cx="285" cy="85" r="31" fill="white" opacity="0.55" />
            {/* Gleam */}
            <circle cx="273" cy="73" r="6" fill="white" opacity="0.8" />
            {/* Handle */}
            <line
              x1="315"
              y1="115"
              x2="344"
              y2="145"
              stroke="var(--brand-violet)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="314"
              y1="116"
              x2="343"
              y2="146"
              stroke="var(--brand-navy)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.2"
            />
            {/* Question mark inside glass */}
            <text
              x="285"
              y="97"
              textAnchor="middle"
              fontSize="34"
              fontWeight="700"
              fill="var(--brand-violet)"
              opacity="0.6"
              fontFamily="system-ui,sans-serif"
            >
              ?
            </text>
          </g>

          {/* Floating sparkles */}
          <circle cx="52" cy="100" r="4" fill="var(--brand-violet)" className="sc-pulse" style={{ animationDelay: "0s" }} />
          <circle cx="310" cy="210" r="3" fill="var(--brand-sun)" className="sc-pulse" style={{ animationDelay: "0.6s" }} />
          <circle cx="80" cy="240" r="5" fill="var(--brand-violet)" className="sc-pulse" style={{ animationDelay: "1.2s" }} opacity="0.4" />
          <circle cx="340" cy="52" r="4" fill="var(--brand-sun)" className="sc-pulse" style={{ animationDelay: "0.3s" }} opacity="0.5" />
          {/* Small x mark */}
          <line x1="38" y1="168" x2="46" y2="176" stroke="var(--brand-violet)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          <line x1="46" y1="168" x2="38" y2="176" stroke="var(--brand-violet)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        </svg>
      </div>

      {/* Text content */}
      <div className="relative z-10 max-w-lg">
        <h1
          className="font-display text-3xl font-bold leading-tight text-navy sm:text-4xl"
          style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)" }}
        >
          Oups, cette page s'est égarée
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground" style={{ fontSize: "clamp(1.125rem, 2.5vw, 1.25rem)" }}>
          La page que vous cherchez n'existe pas ou a été déplacée. Nos conseillers
          sont là pour vous aider à trouver la bonne couverture.
        </p>

        {/* Primary CTA: phone (open) or callback link (closed) */}
        <div className="mt-8">
          {open ? (
            <a
              href={SITE.phone.href}
              onClick={handleCallClick}
              className="inline-flex items-center gap-3 rounded-full bg-cta px-8 py-4 text-lg font-semibold text-cta-foreground shadow-lg transition-all hover:bg-cta-hover hover:shadow-xl active:scale-[0.98]"
              style={{ minHeight: "56px", fontSize: "clamp(1rem, 2vw, 1.125rem)" }}
            >
              <Phone className="h-5 w-5 shrink-0" />
              {SITE.phone.display}
            </a>
          ) : (
            <Link
              href="/mutuelle-sante"
              className="inline-flex items-center gap-3 rounded-full bg-cta px-8 py-4 text-lg font-semibold text-cta-foreground shadow-lg transition-all hover:bg-cta-hover hover:shadow-xl active:scale-[0.98]"
              style={{ minHeight: "56px", fontSize: "clamp(1rem, 2vw, 1.125rem)" }}
            >
              Être rappelé gratuitement
            </Link>
          )}
          <p className="mt-3 text-sm text-muted-foreground">
            {open
              ? "Devis gratuit · sans engagement · réponse immédiate"
              : `Rappel gratuit · du lundi au vendredi de 9h à 18h`}
          </p>
        </div>

        {/* Secondary buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/mutuelle-sante"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-transparent px-6 py-3 text-base font-medium text-primary transition-colors hover:bg-primary/10"
            style={{ minHeight: "56px" }}
          >
            Comparer les mutuelles
          </Link>
          <Link
            href="/mutuelle-senior"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-transparent px-6 py-3 text-base font-medium text-primary transition-colors hover:bg-primary/10"
            style={{ minHeight: "56px" }}
          >
            Mutuelle senior
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-transparent px-6 py-3 text-base font-medium text-foreground/70 transition-colors hover:border-primary hover:text-primary"
            style={{ minHeight: "56px" }}
          >
            <Home className="h-4 w-4" />
            Accueil
          </Link>
        </div>
      </div>
    </section>
  )
}
