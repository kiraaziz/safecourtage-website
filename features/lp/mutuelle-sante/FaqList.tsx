import { cn } from "cn"
import { ChevronDown } from "lucide-react"
import { FAQ } from "./content"

export function FaqList({ itemClassName }: { itemClassName?: string }) {
  return (
    <div className="space-y-3">
      {FAQ.map(({ q, a }) => (
        <details key={q} className={cn("group rounded-2xl border border-line bg-white px-5 py-4 sm:px-6", itemClassName)}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {q}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-violet transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">{a}</p>
        </details>
      ))}
    </div>
  )
}
