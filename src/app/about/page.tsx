import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Notre atelier',
  description: "L'histoire et les méthodes de l'atelier de menuiserie.",
}

// Contenu fictif — à remplacer par l'histoire réelle de l'atelier
const team = [
  { name: 'Maître menuisier', role: "Dessin et assemblage, 12 ans d'atelier" },
  { name: 'Ébéniste', role: 'Finitions, huiles et cires' },
  { name: 'Responsable commandes', role: 'Devis, suivi et livraison' },
]

export default function AboutPage() {
  return (
    <div>
      <section className="max-w-content mx-auto px-gutter py-14 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-xl">
          <h1 className="text-2xl sm:text-3xl font-bold">Notre atelier</h1>
          <div className="mt-6 space-y-4 text-slate leading-body">
            <p>
              L&apos;atelier est né en 2012 d&apos;une idée simple : fabriquer des meubles que
              l&apos;on n&apos;a pas besoin de remplacer. Nous travaillons le bois massif, avec des
              outils manuels et des machines choisies pour leur précision.
            </p>
            <p>
              Chaque commande commence par une discussion : l&apos;usage du meuble, la place
              disponible, l&apos;essence de bois, la finition. Puis nous dessinons, nous vous
              montrons, et nous fabriquons.
            </p>
            <p>
              Le délai affiché sur chaque fiche est un délai réel de fabrication. Nous préférons
              livrer plus tard qu&apos;expédier un meuble qui n&apos;est pas prêt.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/3] bg-frost border border-line rounded overflow-hidden">
          <Image
            src="/images/placeholder.jpg"
            alt="Établi de l'atelier"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-frost" aria-labelledby="team-title">
        <div className="max-w-content mx-auto px-gutter py-16">
          <h2 id="team-title" className="text-xl font-bold mb-8">
            L&apos;équipe
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map(({ name, role }) => (
              <li key={name} className="border-l-2 border-blue pl-5">
                <p className="font-display font-bold text-navy">{name}</p>
                <p className="font-sans text-sm text-slate mt-1">{role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
