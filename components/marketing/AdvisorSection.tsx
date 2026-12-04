import Image from "next/image"
import { CtaLink } from "@/components/global/CtaLink"
import { SITE } from "@/lib/site"

type AdvisorSectionProps = {
  title: string
  text: string
  href: string
  ctaLabel?: string
  image: { src: string; alt: string; width: number; height: number; position?: string }
  /** Short client quote pinned over the photo. */
  quote?: { text: string; author: string }
  /** Photo on the left (default) or right. */
  imageSide?: "left" | "right"
}

/** Human proof: a leaf-cropped photo, a promise about the people, and two ways to reach them. */
export function AdvisorSection({ title, text, href, ctaLabel = "Être rappelé", image, quote, imageSide = "left" }: AdvisorSectionProps) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-20 lg:px-10">
        <div className={`relative h-[22rem] sm:h-[32rem] lg:flex-1 ${imageSide === "right" ? "lg:order-2" : ""}`}>
          <div className={`absolute inset-0 overflow-hidden bg-lavender ${quote ? "sm:right-14" : ""} ${imageSide === "right" ? "leaf" : "leaf-r"}`}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="size-full object-cover transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none"
              style={image.position ? { objectPosition: image.position } : undefined}
            />
          </div>
          {quote && (
            <figure className="absolute right-0 -bottom-6 m-0 w-[min(18rem,80%)] rounded-3xl bg-white p-5 shadow-[0_30px_60px_-24px_rgb(42_16_82/0.4)] sm:bottom-8">
              <p className="text-sun tracking-widest">
                <span className="sr-only">Note : 5 sur 5</span>
                <span aria-hidden="true">★★★★★</span>
              </p>
              <blockquote className="mt-2 font-semibold leading-snug text-navy">« {quote.text} »</blockquote>
              <figcaption className="mt-2 text-sm text-slate-text">{quote.author}</figcaption>
            </figure>
          )}
        </div>

        <div className="lg:flex-1">
          <h2 className="text-4xl leading-[1.02] font-extrabold sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-slate-text">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href={href}>{ctaLabel}</CtaLink>
            <a
              href={SITE.phone.href}
              className="inline-flex h-14 items-center rounded-full bg-lavender px-6 font-bold text-navy transition-colors hover:bg-lavender-strong"
            >
              {SITE.phone.display}
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-text">Conseillers joignables {SITE.hours}.</p>
        </div>
      </div>
    </section>
  )
}
