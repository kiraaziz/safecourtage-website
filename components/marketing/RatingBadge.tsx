import { cn } from "cn"
import { formatRating, SITE } from "@/lib/site"

/** Google rating pill. Renders nothing until the real rating is set in `SITE.googleRating`. */
export function RatingBadge({ className }: { className?: string }) {
  const rating = SITE.googleRating
  if (!rating) return null
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pr-4 pl-1.5 text-sm font-semibold text-navy",
        className
      )}
    >
      <span className="rounded-full bg-sun px-2.5 py-0.5 font-extrabold">★ {formatRating(rating.rating)}/5</span>
      {rating.count} avis clients sur Google
    </p>
  )
}
