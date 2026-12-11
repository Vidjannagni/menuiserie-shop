import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-5 lg:min-h-[calc(90vh-4rem)]">
      {/* Image — 60 % de la largeur sur grand écran */}
      <div className="relative lg:col-span-3 h-72 sm:h-96 lg:h-auto">
        <Image
          src="/images/placeholder.jpg"
          alt="Détail du veinage d'une planche de bois massif"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
        <div className="absolute inset-0 bg-walnut/10" aria-hidden="true" />
      </div>

      {/* Texte — 40 %, aligné à gauche */}
      <div className="lg:col-span-2 bg-ash flex items-center">
        <div className="px-gutter py-14 lg:px-14 max-w-xl">
          <p className="font-sans text-sm text-teak mb-5">Fait à la main, au Maroc</p>
          <h1 className="text-2xl sm:text-[44px] font-bold">
            Chaque meuble porte la marque de son artisan.
          </h1>
          <p className="mt-6 text-iron leading-body">
            Tables, armoires, buffets et lits en bois massif, dessinés et assemblés dans notre
            atelier. Vous choisissez l&apos;essence, les dimensions et la finition ; nous
            fabriquons la pièce qui vous suivra pendant des décennies.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded bg-teak text-ash hover:bg-iron transition-colors duration-150"
            >
              Découvrir le catalogue
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded border border-walnut text-walnut hover:bg-walnut hover:text-ash transition-colors duration-150"
            >
              Notre savoir-faire
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
