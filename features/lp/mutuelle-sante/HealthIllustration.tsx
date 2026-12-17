import { Glasses, HeartPulse, type LucideIcon, Pill, Smile, Stethoscope } from "lucide-react"

type Bubble = { icon: LucideIcon; className: string; iconClassName: string }

/** Floating coverage icons around the heart, placed by percentage so they scale with the card. */
const BUBBLES: Bubble[] = [
  { icon: Stethoscope, className: "top-[14%] left-[9%] size-14 -rotate-6", iconClassName: "size-7 text-violet" },
  { icon: Glasses, className: "bottom-[34%] left-[24%] size-12 rotate-6 max-sm:hidden", iconClassName: "size-6 text-navy" },
  { icon: Smile, className: "top-[12%] right-[11%] size-12 rotate-6", iconClassName: "size-6 text-violet" },
  { icon: Pill, className: "right-[19%] bottom-[14%] size-11 -rotate-12", iconClassName: "size-5 text-navy" },
]

/** Decorative health scene (heart pulse + coverage icons) for the hero card. */
export function HealthIllustration() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-linear-to-br from-[#f1e8ff] via-lavender to-[#fff1dc]">
      <span className="absolute -top-10 -left-8 size-40 rounded-full bg-white/50" />
      <span className="absolute -right-10 -bottom-14 size-48 rounded-full bg-sun/25" />

      {/* Pulse line running behind the heart */}
      <svg aria-hidden="true" viewBox="0 0 400 60" className="absolute inset-x-0 top-1/2 h-12 w-full -translate-y-1/2" preserveAspectRatio="none">
        <polyline
          points="0,30 120,30 140,30 155,8 172,52 188,18 200,30 400,30"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-violet/25"
        />
      </svg>

      <div className="absolute top-1/2 left-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28px] bg-navy shadow-[0_20px_40px_-16px_rgb(42_16_82/0.6)] sm:size-28">
        <HeartPulse className="size-12 text-sun sm:size-14" strokeWidth={2.2} />
        <span className="absolute -top-2 -right-2 flex size-8 items-center justify-center rounded-full bg-white text-lg font-black text-violet shadow-md">
          +
        </span>
      </div>

      {BUBBLES.map(({ icon: Icon, className, iconClassName }) => (
        <span
          key={className}
          className={`absolute flex items-center justify-center rounded-2xl bg-white shadow-[0_12px_24px_-12px_rgb(42_16_82/0.35)] ${className}`}
        >
          <Icon className={iconClassName} />
        </span>
      ))}
    </div>
  )
}
