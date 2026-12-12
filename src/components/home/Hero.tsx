import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'
import { getFeaturedProducts } from '@/lib/catalog'
import Logo from '@/components/layout/Logo'
import { formatPrice } from '@/lib/format'

// Page d'accueil façon affiche : titre, logo, sous-titre, puis un téléphone qui montre l'appli
export default async function Hero() {
  const [featured] = await getFeaturedProducts()

  return (
    <section
      className="relative isolate overflow-hidden text-center px-[5%] pt-8 md:pt-10"
      aria-labelledby="hero-title"
    >
      {/* Bande bleu pâle inclinée derrière le téléphone */}
      <div
        aria-hidden="true"
        className="absolute -z-10 -bottom-[110px] -left-[5%] w-[110%] h-[260px] -skew-y-[5deg]"
        style={{ background: 'linear-gradient(0deg, #cdeab8, #f0f9ea 70%, transparent)' }}
      />

      <h1
        id="hero-title"
        className="flex flex-wrap justify-center gap-x-3 text-[clamp(28px,4vw,48px)] uppercase tracking-wide"
      >
        <span>Menuiserie</span>
        <span className="text-sky">artisanale</span>
      </h1>

      {/* Logo entouré de deux traits cyan, comme sur l'affiche */}
      <div className="relative my-6 md:my-8 flex justify-center">
        <span aria-hidden="true" className="hidden md:block absolute top-1/2 left-[2%] w-[10%] h-[3px] rounded bg-cyan" />
        <Logo size="xl" />
        <span aria-hidden="true" className="hidden md:block absolute top-1/2 right-[2%] w-[10%] h-[3px] rounded bg-cyan" />
      </div>

      <p className="mx-auto mt-5 max-w-[1100px] text-[clamp(17px,2.4vw,31px)] leading-[1.28] font-bold text-navy">
        Meubles en bois massif, dessinés et fabriqués à la main, sur mesure
      </p>

      <div aria-hidden="true" className="mx-auto my-5 h-[5px] w-[230px] max-w-[40%] rounded-full bg-blue" />

      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded bg-navy text-white hover:bg-ocean transition-colors duration-150"
        >
          Découvrir le catalogue
        </Link>
        <Link
          href="/about"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded border border-navy text-navy bg-paper/70 hover:bg-navy hover:text-white transition-colors duration-150"
        >
          Notre savoir-faire
        </Link>
      </div>

      {/* Téléphone : décoratif, coupé en bas comme sur l'affiche */}
      <div aria-hidden="true" className="relative mt-10 flex h-[360px] md:h-[340px] justify-center items-start overflow-hidden pt-3">
        <div className="phone">
          <div className="phone-screen">
            <div className="flex justify-between mb-[18px] text-xs font-bold text-[#111]">
              <span>09:41</span>
              <span>▮ ▮ ◉ ▰</span>
            </div>

            <div className="flex justify-between items-center gap-[5px] mb-[27px]">
              <div>
                <div className="text-[19px] font-extrabold text-navy">
                  Atelier<span className="text-sky">Bois</span>
                </div>
                <div className="mt-[3px] text-[10px] italic text-navy">Des meubles faits main</div>
              </div>
              <ShoppingBag size={20} strokeWidth={1.6} className="text-navy" />
            </div>

            <div className="mb-[7px] text-[11px] font-extrabold text-navy">CATALOGUE</div>
            <div className="mb-2 text-[25px] font-extrabold text-navy">Bonjour !</div>
            <p className="text-xs leading-[1.4] text-navy">
              Découvrez des meubles en bois massif, fabriqués à la main et sur mesure.
            </p>

            <div className="mt-6 rounded-md border border-line bg-frost p-3 text-xs text-navy">
              {featured ? (
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm bg-line">
                    <Image src={featured.images[0]} alt="" fill className="object-cover" sizes="56px" />
                  </div>
                  <div className="min-w-0">
                    <strong>Pièce du moment</strong>
                    <p className="truncate">{featured.name}</p>
                    <p className="font-bold">{formatPrice(featured.price)}</p>
                  </div>
                </div>
              ) : (
                <>
                  <strong>Nouveau catalogue</strong>
                  <p>Parcourez nos meubles et leurs caractéristiques.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
