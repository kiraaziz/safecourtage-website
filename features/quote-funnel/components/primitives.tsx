"use client"

import { cn } from "cn"
import {
  Baby,
  Bike,
  Briefcase,
  Building2,
  Car,
  CarFront,
  Castle,
  Hammer,
  Heart,
  Home,
  Info,
  KeyRound,
  Landmark,
  Laptop,
  type LucideIcon,
  Repeat,
  Shield,
  Stethoscope,
  Store,
  Truck,
  User,
  Users,
} from "lucide-react"
import type { ComponentProps, ReactNode } from "react"
import type { OptionIcon } from "@/lib/quote/products"

export const OPTION_ICONS: Record<OptionIcon, LucideIcon> = {
  user: User,
  heart: Heart,
  baby: Baby,
  users: Users,
  car: Car,
  "car-front": CarFront,
  bike: Bike,
  truck: Truck,
  building: Building2,
  home: Home,
  key: KeyRound,
  castle: Castle,
  briefcase: Briefcase,
  laptop: Laptop,
  hammer: Hammer,
  store: Store,
  stethoscope: Stethoscope,
  shield: Shield,
  landmark: Landmark,
  repeat: Repeat,
}

export function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1 text-xs font-medium text-destructive">
      {message}
    </p>
  )
}

export function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1 block text-xs font-semibold text-navy sm:text-sm">
      {children}
    </label>
  )
}

export function TextField({
  id,
  label,
  error,
  className,
  ...props
}: ComponentProps<"input"> & { id: string; label: string; error?: string }) {
  const errorId = `${id}-error`
  return (
    <div className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="h-13 w-full rounded-2xl border-[1.5px] border-input bg-white px-4 text-base text-navy outline-none transition placeholder:text-slate-text/60 focus-visible:border-violet focus-visible:ring-3 focus-visible:ring-violet/20 aria-invalid:border-destructive aria-invalid:ring-destructive/15"
        {...props}
      />
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export function CtaButton({ className, children, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "inline-flex h-14 items-center justify-center gap-2 rounded-full bg-cta px-8 text-lg font-bold text-cta-foreground shadow-[0_10px_24px_-10px_rgb(107_47_179/0.7)] outline-none transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-cta-hover active:translate-y-0 motion-reduce:transform-none focus-visible:ring-3 focus-visible:ring-cta/40 disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function GhostButton({ className, children, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-3 text-sm sm:h-12 sm:px-5 font-semibold text-slate-text outline-none transition-colors hover:bg-lavender hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function SimulationNotice({ className }: { className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-violet/15 bg-lavender px-4 py-3 text-xs leading-relaxed text-slate-text sm:text-sm",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden />
      <p>
        <span className="font-semibold text-navy">Tarifs indicatifs.</span> Les prix et niveaux de garanties
        affichés sont des estimations simulées, destinées à une première comparaison. Ils seront confirmés par un
        conseiller Safe Courtage avant toute souscription.
      </p>
    </div>
  )
}

type ChoiceCardProps = {
  name: string
  value: string
  checked: boolean
  onSelect: (value: string) => void
  /**
   * Mouse/touch pick only (also fires when the option is already selected).
   * Keyboard arrows only change the value, so keyboard users are never jumped ahead.
   */
  onPick?: (value: string) => void
  label: string
  description?: string
  icon?: LucideIcon
  size?: "lg" | "sm"
  /** Show the description on phones too (hidden there by default to keep cards short). */
  describeOnMobile?: boolean
  className?: string
}

/** Native radio wrapped in a visual card: keyboard + screen reader support for free. */
export function ChoiceCard({
  name,
  value,
  checked,
  onSelect,
  onPick,
  label,
  description,
  icon: Icon,
  size = "lg",
  describeOnMobile = false,
  className,
}: ChoiceCardProps) {
  return (
    <label
      className={cn(
        "group relative flex cursor-pointer items-center gap-4 rounded-[24px] border-2 bg-white text-left transition-[border-color,background-color,box-shadow,transform] hover:-translate-y-0.5 motion-reduce:transform-none",
        "has-focus-visible:ring-3 has-focus-visible:ring-sun",
        size === "lg"
          ? "min-h-32 flex-col items-start justify-between gap-3 p-4 text-left sm:min-h-44 sm:p-6"
          : "min-h-14 px-4 py-3 pr-10",
        checked
          ? "border-violet bg-lavender shadow-[0_18px_36px_-24px_rgb(107_47_179/0.7)]"
          : "border-line hover:border-[#c9b0ee]",
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onSelect(value)}
        // detail > 0 ⇒ real pointer click; keyboard-synthesised clicks have detail === 0.
        onClick={(event) => {
          if (event.detail > 0) onPick?.(value)
        }}
        className="sr-only"
      />
      {Icon && (
        <span
          className={cn(
            "leaf flex shrink-0 items-center justify-center transition-colors",
            size === "lg" ? "size-12 sm:size-16" : "size-9",
            checked ? "bg-violet text-white" : "bg-lavender-strong text-violet",
          )}
          aria-hidden
        >
          <Icon className={size === "lg" ? "size-5 sm:size-7" : "size-4"} />
        </span>
      )}
      <span className="min-w-0">
        <span className={cn("block leading-tight text-navy", size === "lg" ? "font-display text-base font-extrabold tracking-tight sm:text-xl" : "text-sm font-semibold")}>
          {label}
        </span>
        {description && (
          <span className={cn("mt-1 text-xs text-slate-text sm:block sm:text-sm", describeOnMobile ? "block" : "hidden")}>
            {description}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute right-3 size-4 rounded-full border-2 transition",
          size === "lg" ? "top-2.5 right-2.5 size-3.5 sm:top-3 sm:right-3 sm:size-4" : "top-1/2 -translate-y-1/2",
          checked ? "border-violet bg-violet ring-2 ring-white ring-inset" : "border-slate-300",
        )}
      />
    </label>
  )
}
