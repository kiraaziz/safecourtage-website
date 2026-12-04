import { CtaLink } from "@/components/global/CtaLink"

/** Closing violet block with the leaf motif and one action. */
export function FinalCta({ title, text, href, ctaLabel }: { title: string; text: string; href: string; ctaLabel: string }) {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-violet px-7 py-16 text-white sm:px-14 sm:py-20">
        <div aria-hidden="true" className="leaf pointer-events-none absolute -right-16 -bottom-40 size-[26rem] bg-[#8b5cf6] opacity-55" />
        <div aria-hidden="true" className="leaf-r pointer-events-none absolute -top-32 right-56 hidden size-56 bg-sun sm:block" />
        <div className="relative max-w-2xl">
          <h2 className="text-4xl leading-none font-extrabold text-white sm:text-6xl">{title}</h2>
          <p className="mt-5 text-lg text-[#e9ddfb]">{text}</p>
          <CtaLink href={href} tone="light" size="lg" className="mt-9">
            {ctaLabel}
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
