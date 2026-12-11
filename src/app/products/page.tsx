import type { Metadata } from 'next'
import { listProducts } from '@/lib/catalog'
import ProductCatalog from '@/components/products/ProductCatalog'

// Le catalogue change depuis /admin : la page est générée à chaque visite
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Catalogue',
  description: 'Tous nos meubles en bois massif, fabriqués à la main dans notre atelier.',
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { categorie?: string }
}) {
  const products = await listProducts()

  return (
    <div className="max-w-content mx-auto px-gutter py-14">
      <header className="mb-10 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold">Catalogue</h1>
        <p className="mt-3 text-slate leading-body">
          Chaque meuble est fabriqué avec soin dans notre atelier. Contactez-nous pour connaître le
          délai de fabrication et les possibilités sur mesure.
        </p>
      </header>
      <ProductCatalog products={products} initialCategory={searchParams.categorie} />
    </div>
  )
}
