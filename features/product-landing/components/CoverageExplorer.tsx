"use client"

import { cn } from "cn"
import { Check } from "lucide-react"
import { useState } from "react"
import { CtaLink } from "@/components/global/CtaLink"
import {
  COVERAGE_LEVEL_LABELS,
  COVERAGE_LEVELS,
  type CoverageLevel,
  coverageLevelDisplay,
  type InsuranceType,
  PRODUCTS,
} from "@/lib/quote/products"

type CoverageExplorerProps = {
  productType: InsuranceType
  /** Target of the quote button. */
  href: string
  title: string
  intro: string
  examples: Record<string, string>
  note?: string
}

/** Bar length per level: a visual scale, the exact value is printed next to it. */
const LEVEL_FILL: Record<CoverageLevel, number> = { eco: 28, moyen: 52, renforce: 78, max: 100 }

/**
 * "Pick a level, see what it covers": the four coverage categories of the product, with
 * the level value the funnel will use. Pure presentation of `PRODUCTS` data.
 */
export function CoverageExplorer({ productType, href, title, intro, examples, note }: CoverageExplorerProps) {
  const product = PRODUCTS[productType]
  const [level, setLevel] = useState<CoverageLevel>("renforce")

  return (
    <section id="garanties" className="py-20 sm:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-16 lg:px-10">
        <div className="lg:flex-[0.85]">
          <h2 className="text-4xl leading-[1.02] font-extrabold sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-text">{intro}</p>
          <ul className="mt-7 space-y-3 text-base">
            {["Ajustable garantie par garantie", "Les démarches de changement gérées pour vous", "Un conseiller pour valider vos choix"].map(
              (item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-violet" strokeWidth={3} />
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="rounded-[36px] bg-page p-6 ring-1 ring-line sm:p-9 lg:flex-1">
          <fieldset className="m-0 border-0 p-0">
            <legend className="sr-only">Niveau de garanties</legend>
            <div className="inline-flex flex-wrap gap-1 rounded-full bg-lavender-strong p-1.5">
              {COVERAGE_LEVELS.map((value) => {
                const active = value === level
                return (
                  <label
                    key={value}
                    className={cn(
                      "flex h-11 cursor-pointer items-center rounded-full px-5 text-[15px] font-bold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-sun",
                      active ? "bg-white text-navy shadow-[0_4px_12px_-4px_rgb(42_16_82/0.25)]" : "text-slate-text hover:text-navy"
                    )}
                  >
                    <input
                      type="radio"
                      name={`coverage-level-${productType}`}
                      value={value}
                      checked={active}
                      onChange={() => setLevel(value)}
                      className="sr-only"
                    />
                    {COVERAGE_LEVEL_LABELS[value]}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <dl className="mt-8 space-y-6">
            {product.coverage.map((category) => (
              <div key={category.key}>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-bold text-navy">{category.label}</dt>
                  <dd className="m-0 font-bold tabular-nums text-violet">{coverageLevelDisplay(product, category, level)}</dd>
                </div>
                <div aria-hidden="true" className="mt-2 h-3 overflow-hidden rounded-full bg-lavender-strong">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#8b5cf6] to-violet transition-[width] duration-500 motion-reduce:transition-none"
                    style={{ width: `${LEVEL_FILL[level]}%` }}
                  />
                </div>
                <p className="mt-1.5 text-sm text-slate-text">{examples[category.key] ?? category.description}</p>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-4 border-t border-dashed border-[#d6c6ee] pt-6 sm:flex-row sm:items-center sm:justify-between">
            {note && <p className="max-w-sm text-xs leading-relaxed text-slate-text">{note}</p>}
            <CtaLink href={href} className="shrink-0">
              Comparer les offres
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
