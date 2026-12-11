import type { Metadata } from 'next'
import { products } from '@/lib/data'
import ProductCatalog from '@/components/products/ProductCatalog'

export const metadata: Metadata = {
  title: 'Catalogue',
  description: 'Tous nos meubles en bois massif, fabriqués à la main dans notre atelier.',
}

export default function ProductsPage() {
  return (
    <div className="max-w-content mx-auto px-gutter py-14">
      <header className="mb-10 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold">Catalogue</h1>
        <p className="mt-3 text-iron leading-body">
          Chaque meuble est fabriqué après votre commande. Les délais indiqués sont ceux de la
          fabrication, hors livraison.
        </p>
      </header>
      <ProductCatalog products={products} />
    </div>
  )
}
