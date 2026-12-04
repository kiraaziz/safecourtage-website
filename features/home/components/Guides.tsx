import Link from "next/link"

const GUIDES = [
  { tag: "Retraite", title: "Le plan épargne retraite (PER) expliqué", href: "/plan-epargne-retraite-per", tone: "bg-lavender text-violet" },
  { tag: "Prévoyance", title: "Assurance obsèques : protéger vos proches", href: "/assurance-obseques", tone: "bg-sun-soft text-[#92400e]" },
  { tag: "Voyage", title: "Bien choisir son assurance voyage", href: "/comment-opter-pour-une-assurance-assurance-voyage", tone: "bg-mint text-mint-foreground" },
] as const

export function Guides() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Guides pratiques</h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className={`flex h-56 flex-col justify-between rounded-[28px] p-7 transition-transform duration-200 hover:-translate-y-1 motion-reduce:transform-none ${guide.tone}`}
              >
                <span className="text-xs font-bold tracking-wider uppercase">{guide.tag}</span>
                <span className="font-display text-2xl leading-tight font-extrabold tracking-tight text-navy">{guide.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
