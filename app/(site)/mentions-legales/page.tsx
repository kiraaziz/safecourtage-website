import { pageMetadata } from "@/lib/seo"
export const metadata = pageMetadata("/mentions-legales", {
  title: "Mentions légales",
  description: "Mentions légales et informations réglementaires de Safe Courtage, cabinet de courtage en assurance.",
})

export default function MentionsLegalesPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/10 to-transparent pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            Informations légales
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy">Mentions légales</h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 prose prose-sm sm:prose-base max-w-none">
        <div>
          <h2 className="text-xl font-bold text-navy mb-4">1. Éditeur du site</h2>
          <p className="text-foreground/70 leading-relaxed">
            Le présent site internet est édité par <strong>Safe Courtage</strong>, société de courtage en assurance immatriculée à l'ORIAS.
          </p>
          <p className="text-foreground/70 leading-relaxed mt-2">
            <strong>Siège social :</strong> France<br />
            <strong>Téléphone :</strong> 01 89 71 18 76<br />
            <strong>Numéro ORIAS :</strong> disponible sur demande<br />
            <strong>Autorité de contrôle :</strong> ACPR (Autorité de Contrôle Prudentiel et de Résolution)
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">2. Hébergement</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">3. Activité réglementée</h2>
          <p className="text-foreground/70 leading-relaxed">
            Safe Courtage exerce en qualité de courtier en assurances, activité réglementée par le Code des assurances. À ce titre, nous sommes immatriculés à l'ORIAS (Organisme pour le Registre des Intermédiaires en Assurance) et soumis au contrôle de l'ACPR.
          </p>
          <p className="text-foreground/70 leading-relaxed mt-2">
            Conformément à la réglementation, nous disposons d'une assurance de responsabilité civile professionnelle et d'une garantie financière.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">4. Propriété intellectuelle</h2>
          <p className="text-foreground/70 leading-relaxed">
            L'ensemble du contenu du site (textes, images, logos, graphiques) est la propriété exclusive de Safe Courtage ou de ses partenaires. Toute reproduction, même partielle, sans autorisation préalable écrite est interdite.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">5. Protection des données personnelles</h2>
          <p className="text-foreground/70 leading-relaxed">
            Les données personnelles collectées sur ce site sont traitées conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés.
          </p>
          <p className="text-foreground/70 leading-relaxed mt-2">
            Vous disposez d'un droit d'accès, de rectification, d'effacement et de portabilité de vos données. Pour exercer ces droits, contactez-nous par téléphone au 01 89 71 18 76.
          </p>
          <p className="text-foreground/70 leading-relaxed mt-2">
            Les informations recueillies via nos formulaires sont utilisées uniquement dans le cadre de la gestion de votre demande d'assurance. Elles ne sont pas cédées à des tiers sans votre consentement, à l'exception de nos partenaires assureurs nécessaires à l'établissement de votre devis.
          </p>
          <p className="text-foreground/70 leading-relaxed mt-2">
            Lorsque vous arrivez sur notre site depuis une annonce publicitaire, nous enregistrons, sans cookie, l'identifiant du clic, votre adresse IP, le type d'appareil et votre activité sur la page (durée, interactions, demande de devis). Ces données servent uniquement à détecter les clics frauduleux et à protéger nos formulaires (intérêt légitime) ; elles sont conservées 30 jours au plus, puis supprimées.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">6. Cookies</h2>
          <p className="text-foreground/70 leading-relaxed">
            Ce site utilise des cookies techniques nécessaires à son bon fonctionnement. Aucun cookie de mesure d'audience ou publicitaire n'est déposé sans votre consentement. Détails et gestion de vos choix dans notre{" "}
            <a href="/cookies" className="text-primary hover:underline">politique cookies</a>.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">7. Limitation de responsabilité</h2>
          <p className="text-foreground/70 leading-relaxed">
            Les informations présentées sur ce site ont un caractère général et ne constituent pas un conseil en assurance personnalisé. Safe Courtage ne saurait être tenu responsable des décisions prises sur la seule base des informations disponibles sur ce site.
          </p>
          <p className="text-foreground/70 leading-relaxed mt-2">
            Les devis présentés sont indicatifs et peuvent varier en fonction de votre situation réelle, évaluée lors de la souscription.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">8. Médiation</h2>
          <p className="text-foreground/70 leading-relaxed">
            En cas de litige avec notre cabinet, vous pouvez, après avoir tenté de régler le différend directement avec nous, recourir gratuitement à la médiation de l'assurance. Le médiateur de l'assurance est accessible sur{" "}
            <a href="https://www.mediation-assurance.org" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              www.mediation-assurance.org
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy mb-4">9. Droit applicable</h2>
          <p className="text-foreground/70 leading-relaxed">
            Le présent site est régi par le droit français. Tout litige relatif à son utilisation sera soumis à la compétence des tribunaux français.
          </p>
        </div>

        <p className="text-xs text-foreground/50 pt-4 border-t border-border/50">
          Dernière mise à jour : décembre 2024
        </p>
      </section>
    </div>
  )
}
