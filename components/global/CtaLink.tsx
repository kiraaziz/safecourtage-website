import Link from "next/link"
import type { ComponentProps } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"

type CtaTone = "cta" | "primary" | "light" | "soft" | "sun"
type CtaSize = "sm" | "md" | "lg"

const TONE: Record<CtaTone, string> = {
  cta: "bg-cta text-cta-foreground shadow-[0_10px_24px_-10px_rgb(107_47_179/0.7)] hover:bg-cta-hover focus-visible:ring-cta/40",
  primary: "bg-cta text-cta-foreground shadow-[0_10px_24px_-10px_rgb(107_47_179/0.7)] hover:bg-cta-hover focus-visible:ring-cta/40",
  light: "bg-white text-navy hover:bg-lavender focus-visible:ring-white/60",
  soft: "bg-lavender text-navy hover:bg-lavender-strong focus-visible:ring-violet/30",
  sun: "bg-sun text-navy hover:bg-[#ffa726] focus-visible:ring-sun/50",
}

const SIZE: Record<CtaSize, string> = {
  sm: "h-11 px-5 text-sm",
  md: "h-14 px-7 text-base",
  lg: "h-16 px-9 text-lg",
}

type CtaLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  tone?: CtaTone
  size?: CtaSize
  /** Show the trailing arrow (default true). */
  arrow?: boolean
  className?: string
}

/** Pill call-to-action: one link, one tab stop. Steps up on hover, presses on click. */
export function CtaLink({ tone = "cta", size = "md", arrow = true, className, children, ...props }: CtaLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        "group/cta inline-flex items-center justify-center gap-2.5 rounded-full font-bold outline-none",
        "transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        "focus-visible:ring-3 focus-visible:ring-offset-2 motion-reduce:transform-none",
        TONE[tone],
        SIZE[size],
        className
      )}
    >
      <span className="min-w-0">{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-[1.1em] shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transform-none"
        />
      )}
    </Link>
  )
}
