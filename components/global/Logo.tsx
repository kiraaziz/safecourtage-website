import Image from "next/image"
import { cn } from "cn"

type LogoProps = {
  /** `white` renders the logo in one flat colour for dark backgrounds. */
  tone?: "color" | "white"
  /** Load eagerly (header above the fold). */
  priority?: boolean
  className?: string
}

/** The original Safe Courtage logo (violet "SAFE" with the leaf A, "courtage" below). */
export function Logo({ tone = "color", priority = false, className }: LogoProps) {
  return (
    <Image
      src="/brand/safe-courtage-logo.png"
      alt="Safe Courtage"
      width={676}
      height={336}
      priority={priority}
      className={cn("h-10 w-auto", tone === "white" && "brightness-0 invert", className)}
    />
  )
}
