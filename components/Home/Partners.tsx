type Partner = {
    src: string
    alt: string
    href: string | null
}

const PARTNERS: Partner[] = [
    { src: "https://safecourtage.fr/wp-content/uploads/2023/01/april-1-e1672739297517.png", alt: "April", href: null },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/09/logo-fma-assurances@2x.png", alt: "FMA Assurances", href: null },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/09/neoliane-png.png", alt: "Neoliane", href: null },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/09/logo-netvox-e1695998189482-removebg-preview.png", alt: "Netvox", href: null },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/01/swisslife-e1672832341144.png", alt: "Swiss Life", href: "https://www.swisslife.fr/" },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/09/Logo_Alptis-e1695997946343.png", alt: "Alptis", href: null },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/09/assurema.png", alt: "Assurema", href: null },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/09/png.png", alt: "Zephir Assurances", href: null },
    { src: "https://safecourtage.fr/wp-content/uploads/2023/09/Logo-officiel-SOLLY-AZAR_0.png", alt: "Solly Azar", href: null },
]

function PartnerLogo({ partner }: { partner: Partner }) {
    const { src, alt, href } = partner

    const cardClass =
        "group flex h-20 items-center justify-center rounded-2xl border border-primary/20 bg-background p-3 sm:h-28 sm:rounded-3xl sm:p-6"

    const logo = (
        <img
            src={src}
            alt={alt}
            className="h-8 w-auto max-w-full object-contain opacity-80 transition-opacity group-hover:opacity-100 sm:h-12"
        />
    )

    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={alt} className={cardClass}>
                {logo}
            </a>
        )
    }

    return <div className={cardClass}>{logo}</div>
}

export function Partners() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center">
                <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                    Les <span className="text-primary">meilleurs assureurs</span> sélectionnés pour vous
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Nous comparons les offres de nos{" "}
                    <strong className="font-semibold text-foreground">compagnies partenaires</strong> pour
                    vous proposer des garanties adaptées au{" "}
                    <span className="font-semibold text-primary">meilleur tarif</span>.
                </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-5xl grid-cols-4 gap-3 sm:mt-14 sm:gap-5">
                {PARTNERS.map((partner) => (
                    <PartnerLogo key={partner.src} partner={partner} />
                ))}
            </div>
        </section>
    )
}