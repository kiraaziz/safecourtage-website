import { cn } from "cn"
import { shared } from "@/lib/data/shared"
import { formatRating, SITE } from "@/lib/site"

type Testimonial = (typeof shared.testimonials)[number]

/** "Voleta Labrecque" → "Voleta L." — enough to feel real without a full name on an ad page. */
function shortName(author: string): string {
  const [first, ...rest] = author.split(" ")
  const last = rest.at(-1)
  return last ? `${first} ${last.charAt(0)}.` : (first ?? author)
}

/** Distinct quotes only: the source data repeats one testimonial word for word. */
function uniqueQuotes(items: readonly Testimonial[]): Testimonial[] {
  const seen = new Set<string>()
  return items.filter((item) => {
    if (seen.has(item.quote)) return false
    seen.add(item.quote)
    return true
  })
}

export function Testimonials({ title = "Ils ont changé d’assurance avec nous" }: { title?: string }) {
  const items = uniqueQuotes(shared.testimonials).slice(0, 3)
  const rating = SITE.googleRating

  return (
    <section id="avis" className="bg-page py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[14ch] text-4xl leading-[1.02] font-extrabold sm:text-5xl">{title}</h2>
          {rating && (
            <p className="flex items-center gap-4 rounded-3xl border border-line bg-white px-5 py-4">
              <span className="font-display text-4xl font-extrabold text-navy">{formatRating(rating.rating)}</span>
              <span>
                <span aria-hidden="true" className="tracking-widest text-sun">★★★★★</span>
                <span className="block text-sm text-slate-text">{rating.count} avis Google</span>
              </span>
            </p>
          )}
        </div>

        <ul className="mt-12 grid grid-cols-1 items-start gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const featured = index === 1
            return (
              <li key={item.author} className={cn(featured && "md:mt-10")}>
                <figure
                  className={cn(
                    "m-0 rounded-[28px] p-7",
                    featured ? "bg-violet text-white" : "border border-line bg-white text-navy"
                  )}
                >
                  <p className={cn("tracking-widest", featured ? "text-sun" : "text-[#d97706]")}>
                    <span className="sr-only">Note : {item.stars} sur 5</span>
                    <span aria-hidden="true">
                      {"★".repeat(item.stars)}
                      <span className="opacity-30">{"★".repeat(5 - item.stars)}</span>
                    </span>
                  </p>
                  <blockquote className="mt-4 font-display text-xl leading-snug font-bold tracking-tight">
                    « {item.quote} »
                  </blockquote>
                  <figcaption className={cn("mt-6 text-sm", featured ? "text-[#e9ddfb]" : "text-slate-text")}>
                    <strong className={featured ? "text-white" : "text-navy"}>{shortName(item.author)}</strong>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
