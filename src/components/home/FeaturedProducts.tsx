import Link from 'next/link'
import { getFeaturedProducts } from '@/lib/catalog'
import ProductGrid from '@/components/products/ProductGrid'

export default async function FeaturedProducts() {
  const featured = await getFeaturedProducts()

  return (
    <section className="max-w-content mx-auto px-gutter py-20" aria-labelledby="featured-title">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <div>
          <h2 id="featured-title" className="text-xl sm:text-2xl font-bold">
            Pièces remarquables
          </h2>
          <p className="mt-2 text-iron max-w-prose">
            Une sélection de meubles représentatifs de notre travail.
          </p>
        </div>
        <Link
          href="/products"
          className="font-sans text-sm text-teak underline underline-offset-4 hover:text-iron"
        >
          Voir tout le catalogue
        </Link>
      </div>
      <ProductGrid products={featured} />
    </section>
  )
}
