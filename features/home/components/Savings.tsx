import Link from "next/link"

const SAVINGS = [
  { percent: 60, label: "Assurance emprunteur", href: "/assurance-emprunteur" },
  { percent: 35, label: "Assurance habitation", href: "/assurance-habitation" },
  { percent: 30, label: "Mutuelle santé", href: "/mutuelle-sante" },
  { percent: 25, label: "Prévoyance et auto", href: "/assurance_auto" },
] as const

/** Maximum discounts obtained, per product — large type, one link each. */
export function Savings() {
  return (
    <section className="bg-page py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="text-4xl leading-none font-extrabold sm:text-5xl">Ce que nous obtenons, en chiffres</h2>
        <p className="mt-4 max-w-xl text-lg text-slate-text">Remises maximales obtenues sur les cotisations de nos clients, selon le type de contrat.</p>
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAVINGS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="group block rounded-[32px] border border-line bg-white p-8 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgb(42_16_82/0.45)] motion-reduce:transform-none"
              >
                <span className="block font-display text-7xl leading-[0.9] font-extrabold tracking-tight text-violet tabular-nums sm:text-8xl">
                  {item.percent}
                  <span className="text-5xl">%</span>
                </span>
                <span className="mt-4 block text-lg font-bold text-navy">{item.label}</span>
                <span className="text-slate-text group-hover:text-violet">Comparer →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
