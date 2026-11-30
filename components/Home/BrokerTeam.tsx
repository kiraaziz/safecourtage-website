"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function BrokerTeam() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 mt-10 space-y-24 lg:space-y-36">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 relative items-center">
        <motion.svg
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          xmlns="http://www.w3.org/2000/svg"
          className="absolute fill-primary/20 -left-70 scale-100 hidden lg:block pointer-events-none"
          width="256"
          height="256"
          fill="none"
        >
          <path d="M 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 128 L 64 128 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z M 128 64 L 128 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 Z M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 128 0 L 192 0 Z" />
        </motion.svg>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-4 lg:col-span-3 h-full flex flex-col justify-center"
        >
          <p className="text-sm text-primary bg-primary/10 w-max px-3 rounded-full">
            Découvrez Nos Services Personnalisés
          </p>
          <h2 className="text-3xl font-medium">
            Transformez Votre Assurance en Atout Financier avec Safe Courtage
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Explorez nos services et découvrez comment Safe Courtage peut transformer l'assurance en un atout pour votre bien-être financier. Contactez-nous aujourd'hui pour discuter de vos besoins spécifiques et laissez-nous vous aider à trouver les solutions d'assurance qui vous conviennent le mieux.
          </p>
          <div className="pt-2">
            <Button className="rounded-full py-5 px-8">
              <Link href="/comparateur-assurance-nos-produits-assurance">
                En savoir plus
              </Link>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.25 } }}
          className="bg-primary/20 rounded-4xl lg:col-span-2 h-80 lg:h-full lg:max-h-100 flex items-end justify-end overflow-visible"
        >
          <img src="/images/3.png" className="h-full w-full object-cover rounded-3xl" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 relative items-center">
        <motion.svg
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          xmlns="http://www.w3.org/2000/svg"
          className="absolute fill-primary/20 -right-70 hidden lg:block pointer-events-none"
          width="256"
          height="256"
          fill="none"
        >
          <path d="M 191.173 128.005 C 156.208 128.448 128 156.93 128 192 C 128 227.346 156.654 256 192 256 L 256 256 L 256 216 L 192 216 C 178.745 216 168 205.255 168 192 C 168 178.745 178.745 168 192 168 L 256 168 L 256 88 L 192 88 C 178.745 88 168 77.255 168 64 C 168 50.745 178.745 40 192 40 L 256 40 L 256 0 L 192 0 C 156.654 0 128 28.654 128 64 C 128 99.346 156.654 128 192 128 Z M 0 40 L 64 40 C 77.255 40 88 50.745 88 64 C 88 77.255 77.255 88 64 88 L 0 88 L 0 168 L 64 168 C 77.255 168 88 178.745 88 192 C 88 205.255 77.255 216 64 216 L 0 216 L 0 256 L 64 256 C 99.346 256 128 227.346 128 192 C 128 156.93 99.792 128.448 64.827 128.005 L 64 128 C 99.346 128 128 99.346 128 64 C 128 28.654 99.346 0 64 0 L 0 0 Z" />
        </motion.svg>
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.25 } }}
          className="bg-primary/20 rounded-4xl lg:col-span-2 h-80 lg:h-full lg:max-h-100 flex items-end justify-end overflow-visible order-2 lg:order-1"
        >
          <img src="/images/2.jpg" className="h-full w-full object-cover translate-x-2 translate-y-2 sm:translate-x-5 sm:translate-y-5 rounded-3xl" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-4 lg:col-span-3 h-full flex flex-col justify-center order-1 lg:order-2"
        >
          <p className="text-sm text-primary bg-primary/10 w-max px-3 rounded-full">
            Notre Équipe de Courtiers Mutuell
          </p>
          <h2 className="text-3xl font-medium">
            Transformez Votre Assurance en Atout Financier avec Safe Courtage
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Notre équipe dévouée de courtiers mutuelle et d'experts en assurance est prête à mettre en œuvre son savoir-faire pour vous offrir les meilleurs produits et services sur le marché. Que vous cherchiez à optimiser votre couverture d'assurance santé, à protéger votre domicile, ou à assurer vos biens, nous avons les solutions pour répondre à vos besoins.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 relative items-center">
        <motion.svg
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          xmlns="http://www.w3.org/2000/svg"
          className="absolute fill-primary/20 -left-90 scale-125 rotate-12 hidden lg:block pointer-events-none"
          width="256"
          height="256"
          fill="none"
        >
          <path d="M 128 128 C 128 198.692 70.692 256 0 256 C 0 185.308 57.308 128 128 128 Z M 128 128 C 198.692 128 256 185.308 256 256 C 185.308 256 128 198.692 128 128 Z M 0 0 C 70.692 0 128 57.308 128 128 C 57.308 128 0 70.692 0 0 Z M 256 0 C 256 70.692 198.692 128 128 128 C 128 57.308 185.308 0 256 0 Z" />
        </motion.svg>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-4 lg:col-span-3 h-full flex flex-col justify-center"
        >
          <h2 className="text-3xl font-medium">
            La manière simple et sûre de gérer vos contrats d'assurance
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Protégez votre budget avec safe-courtage: le meilleur de l'assurance.Un courtier d'assurance pour vous accompagner dans la gestion de vos contrats.
          </p>
          <div className="pt-2">
            <Button className="rounded-full py-5 px-8">
              <Link href="/comparateur-assurance-nos-produits-assurance">
                En savoir plus
              </Link>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.25 } }}
          className="bg-primary/20 rounded-4xl lg:col-span-2 h-80 sm:h-120 flex items-end justify-end overflow-visible"
        >
          <img src="/images/4.jpg" className="h-full w-full object-cover translate-x-2 translate-y-2 sm:translate-x-5 sm:translate-y-5 rounded-3xl" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 relative items-center">
        <motion.svg
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          xmlns="http://www.w3.org/2000/svg"
          className="absolute fill-primary/20 -right-70 scale-100 hidden lg:block pointer-events-none"
          width="256"
          height="256"
          fill="none"
        >
          <path d="M 128 128 C 198.692 128 256 185.308 256 256 L 151.883 256 C 149.812 220.307 120.213 192 84 192 C 47.787 192 18.188 220.307 16.117 256 L 0 256 C 0 185.308 57.308 128 128 128 Z M 104.117 0 C 106.188 35.694 135.787 64 172 64 C 208.213 64 237.812 35.694 239.883 0 L 256 0 C 256 70.692 198.692 128 128 128 C 57.308 128 0 70.692 0 0 Z" />
        </motion.svg>
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.25 } }}
          className="bg-primary/20 rounded-4xl lg:col-span-2 h-80 lg:h-full lg:max-h-100 flex items-end justify-end overflow-visible order-2 lg:order-1"
        >
          <img src="/images/5.png" className="h-full w-full object-cover translate-x-6 sm:translate-x-20 rotate-12 rounded-3xl" style={{ filter: "sepia(0.4) saturate(0.8) hue-rotate(20deg) brightness(1.1)" }} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-4 lg:col-span-3 h-full flex flex-col justify-center order-1 lg:order-2"
        >
          <h2 className="text-3xl font-medium">
            Tranquillité d'Esprit avec des Tarifs Compétitifs et une Protection Complète
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Chez Safe Courtage, nous croyons en la valeur de la tranquillité d'esprit. En travaillant avec nous, vous bénéficierez de tarifs compétitifs, d'une couverture complète et de l'assurance que vous êtes correctement protégé. Nous sommes fiers de mettre en avant notre capacité à négocier les meilleurs accords pour nos clients tout en offrant un service client exceptionnel.
          </p>
        </motion.div>
      </div>
    </section>
  )
}