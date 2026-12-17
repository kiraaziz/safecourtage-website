import { Cookie } from "lucide-react"
import { CookieSettingsButton } from "@/features/consent/CookieSettingsButton"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata("/cookies", {
  title: "Politique cookies",
  description: "Comment Safe Courtage utilise les cookies et comment gérer vos choix à tout moment.",
})

const COOKIES = [
  { name: "sc_consent", provider: "Safe Courtage", purpose: "Mémorise votre choix de cookies", category: "Nécessaire", duration: "13 mois" },
  { name: "Stockage de session", provider: "Safe Courtage", purpose: "Conserve votre devis et la source de votre visite le temps de la navigation", category: "Nécessaire", duration: "Fermeture de l’onglet" },
  { name: "_ga, _ga_*", provider: "Google Analytics", purpose: "Mesure d’audience : pages vues, parcours de visite", category: "Mesure d’audience", duration: "13 mois" },
  { name: "_gcl_au, _gcl_aw", provider: "Google Ads", purpose: "Mesure des conversions issues de nos annonces", category: "Publicité", duration: "90 jours" },
  { name: "IDE, test_cookie", provider: "Google (DoubleClick)", purpose: "Publicité ciblée et limitation de répétition des annonces", category: "Publicité", duration: "13 mois max." },
] as const

const SECTIONS = [
  {
    title: "1. Qu’est-ce qu’un cookie ?",
    body: [
      "Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, mobile, tablette) lors de la consultation d’un site. Il permet au site de reconnaître votre navigateur et de mémoriser certaines informations pendant une durée limitée.",
    ],
  },
  {
    title: "2. Les cookies que nous utilisons",
    body: [
      "Cookies nécessaires : indispensables au fonctionnement du site (mémorisation de votre choix, sécurité, conservation de votre devis). Ils ne nécessitent pas votre consentement.",
      "Cookies de mesure d’audience : ils nous permettent de connaître la fréquentation du site et d’en améliorer le contenu. Ils ne sont déposés qu’avec votre accord.",
      "Cookies publicitaires : déposés par Google, ils mesurent l’efficacité de nos annonces et permettent d’afficher des offres adaptées sur d’autres sites. Ils ne sont déposés qu’avec votre accord.",
    ],
  },
  {
    title: "3. Votre consentement",
    body: [
      "Lors de votre première visite, un bandeau vous permet d’accepter, de refuser ou de personnaliser les cookies. Refuser est aussi simple qu’accepter, et refuser n’empêche pas l’accès au site.",
      "Votre choix est conservé 13 mois. À l’issue de ce délai, il vous sera de nouveau demandé.",
      "Tant que vous n’avez pas accepté, les outils Google fonctionnent en « mode consentement » : aucun cookie publicitaire ou de mesure d’audience n’est déposé sur votre terminal.",
    ],
  },
  {
    title: "4. Modifier votre choix",
    body: [
      "Vous pouvez changer d’avis à tout moment grâce au bouton ci-dessous ou au lien « Gestion des cookies » présent en bas de chaque page. Vous pouvez aussi configurer votre navigateur pour bloquer les cookies ; certaines fonctionnalités du site pourraient alors ne plus fonctionner.",
    ],
  },
  {
    title: "5. Vos droits",
    body: [
      "Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification, d’effacement et d’opposition sur vos données. Pour l’exercer, contactez-nous au 01 89 71 18 76. Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).",
    ],
  },
] as const

export default function CookiesPage() {
  return (
    <div className="-mt-20">
      <section className="bg-linear-to-b from-primary/10 to-transparent pt-32 pb-10 sm:pt-40 sm:pb-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Cookie className="size-3.5" aria-hidden="true" />
            Vie privée
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Politique cookies</h1>
          <p className="mt-4 max-w-2xl text-foreground/70">
            Nous utilisons des cookies avec votre accord pour mesurer l’audience du site et l’efficacité de nos publicités.
            Vous gardez la main sur vos choix à tout moment.
          </p>
          <CookieSettingsButton className="mt-6 inline-flex h-12 cursor-pointer items-center rounded-full bg-cta px-6 text-sm font-bold text-cta-foreground transition-colors hover:bg-cta-hover">
            Gérer mes cookies
          </CookieSettingsButton>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-xl font-bold text-navy">{section.title}</h2>
            <div className="space-y-3">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-foreground/70">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}

        <section>
          <h2 className="mb-4 text-xl font-bold text-navy">6. Liste des cookies</h2>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-lavender text-navy">
                <tr>
                  {["Nom", "Émetteur", "Finalité", "Catégorie", "Durée"].map((heading) => (
                    <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COOKIES.map((cookie) => (
                  <tr key={cookie.name}>
                    <td className="px-4 py-3 font-mono text-xs text-navy">{cookie.name}</td>
                    <td className="px-4 py-3 text-foreground/70">{cookie.provider}</td>
                    <td className="px-4 py-3 text-foreground/70">{cookie.purpose}</td>
                    <td className="px-4 py-3 text-foreground/70">{cookie.category}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-foreground/70">{cookie.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
