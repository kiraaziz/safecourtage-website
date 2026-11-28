import { ArrowUpRight } from "lucide-react"

const partners = [
  { src: "https://safecourtage.fr/wp-content/uploads/2023/01/april-1-e1672739297517.png", alt: "logo april", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/logo-fma-assurances@2x.png", alt: "fma-assurances", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/neoliane-png.png", alt: "neoliane-png", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/logo-netvox-e1695998189482-removebg-preview.png", alt: "netvox", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/01/swisslife-e1672832341144.png", alt: "swisslife", href: "https://www.swisslife.fr/" },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/Logo_Alptis-e1695997946343.png", alt: "Logo_Alptis", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/assurema.png", alt: "assurema", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/png.png", alt: "zephir assurances logo", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/Logo-officiel-SOLLY-AZAR_0.png", alt: "officiel-SOLLY-AZAR", href: null },
]


export function Hero() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden">
        <div className="relative px-4 mx-auto py-60 bg-linear-to-b from-primary/20 via-primary/10">
          <div className=" max-w-7xl mx-auto">
            <p className="font-medium bg-primary/10 py-1 px-4 w-max rounded-full text-primary mb-4 text-sm">
              Cabinet de Courtage Polyvalent
            </p>
            <h1 className="text-5xl font-bold tracking-tight max-w-2xl text-primary">
              Safe Courtage vous offre une gamme complète de services en assurance.
            </h1>
            <p className="text-foreground/60 max-w-2xl mt-3 text-sm">
              Notre expertise s'étend bien au-delà de la simple médiation en courtier mutuelle. Nous sommes votre guichet unique pour tous vos besoins d'assurance, que ce soit pour la santé, la vie, l'automobile, l'habitation ou plus encore.
            </p>
            <div className="flex items-center justify-start mt-5 -space-x-2">
              <button className="bg-primary text-xl px-8 h-14 rounded-full text-primary-foreground pr-12">Demander Devis</button>
              <button className="bg-primary flex items-center justify-center text-xl w-14 h-14 rounded-full text-primary-foreground">
                <ArrowUpRight className="" size={30} />
              </button>
            </div>
          </div>
          <div className="absolute scale-115 h-120 w-120 bg-primary/50 backdrop-blur-3xl rounded-full top-35 right-40 flex items-center justify-end overflow-hidden">
            <img src="/images/1.png" className=" translate-y-15 scale-110" />
          </div>
          <div className="absolute right-20 scale-200 rotate-90 top-40 -z-50">
            <svg className="fill-primary/40" xmlns="http://www.w3.org/2000/svg" width="256" height="256" fill="none"><path d="M 64 128 C 64 163.346 92.654 192 128 192 L 128 256 C 57.308 256 0 198.692 0 128 Z M 192 128 C 192 163.346 220.654 192 256 192 L 256 256 C 185.308 256 128 198.692 128 128 Z M 64 0 C 64 35.346 92.654 64 128 64 L 128 128 C 57.308 128 0 70.692 0 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z"></path></svg>
          </div>
          <div className="absolute right-120 scale-100 rotate-90 ">
            <svg className="fill-primary/20" xmlns="http://www.w3.org/2000/svg" width="256" height="256" fill="none"><path d="M 64 128 C 64 163.346 92.654 192 128 192 L 128 256 C 57.308 256 0 198.692 0 128 Z M 192 128 C 192 163.346 220.654 192 256 192 L 256 256 C 185.308 256 128 198.692 128 128 Z M 64 0 C 64 35.346 92.654 64 128 64 L 128 128 C 57.308 128 0 70.692 0 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z"></path></svg>
          </div>
        </div>


      </section>
      <section className="overflow-hidden py-12 mt-10">
        <div className="flex w-max animate-marquee">
          {[...partners, ...partners].map((partner, i) => (
            <a key={i} href={partner.href ?? undefined} className="px-8">
              <img src={partner.src} alt={partner.alt} className="h-12 w-auto object-contain" />
            </a>
          ))}
        </div>
        <h2 className="mx-auto mt-5 text-center text-foreground/60 text-sm">
          Trouver l'assurance qui vous convient et assure votre remboursement risque
        </h2>
      </section>
    </div>
  )
}