import { SITE } from "@/lib/site"

export type ProofItem = { value: string; label: string }

export const DEFAULT_PROOF: readonly ProofItem[] = [
  { value: String(SITE.insurers), label: "assureurs comparés en une seule demande" },
  { value: "2 min", label: "pour voir vos tarifs, sans appel obligatoire" },
  { value: "0 €", label: "de frais pour vous : le service est gratuit" },
  { value: "1", label: "conseiller dédié, du devis jusqu’au sinistre" },
]

/** Row of large figures: the facts that make the promise credible. */
export function ProofBand({ items = DEFAULT_PROOF }: { items?: readonly ProofItem[] }) {
  return (
    <section aria-label="Safe Courtage en chiffres" className="border-y border-line bg-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 lg:grid-cols-4 lg:px-10">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="sr-only">{item.label}</dt>
            <dd className="m-0">
              <span
                className={`block font-display leading-none font-extrabold tracking-tight text-violet ${
                  item.value.length > 8 ? "text-3xl sm:text-4xl" : "text-5xl sm:text-6xl"
                }`}
              >
                {item.value}
              </span>
              <span className="mt-3 block max-w-[22ch] text-sm leading-snug text-slate-text sm:text-base">{item.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
