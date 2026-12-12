import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProduct, getSimilarProducts } from '@/lib/catalog'
import AddToCartButton from '@/components/products/AddToCartButton'
import AskWhatsAppButton from '@/components/products/AskWhatsAppButton'
import { getSettings } from '@/lib/settings'
import ProductGallery from '@/components/products/ProductGallery'
import ProductGrid from '@/components/products/ProductGrid'
import { formatPrice } from '@/lib/format'

// Le catalogue change depuis /admin : la page est générée à chaque visite
export const dynamic = 'force-dynamic'

interface PageProps {
  params: { id: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = await getProduct(params.id)
  return product
    ? { title: product.name, description: product.description || undefined }
    : { title: 'Meuble introuvable' }
}

export default async function ProductPage({ params }: PageProps) {
  const product = await getProduct(params.id)
  const settings = await getSettings()
  if (!product) notFound()

  const similar = await getSimilarProducts(product)
  const { dimensions } = product

  // Seules les informations renseignées sont affichées
  const details: { label: string; value: React.ReactNode }[] = []
  if (product.material) details.push({ label: 'Matériau', value: product.material })
  if (dimensions) {
    details.push({
      label: 'Dimensions',
      value: (
        <>
          {dimensions.width} × {dimensions.depth} × {dimensions.height} cm
          <span className="block text-xs text-slate/80">largeur × profondeur × hauteur</span>
        </>
      ),
    })
  }
  if (product.craftTime) details.push({ label: 'Fabrication', value: product.craftTime })
  product.characteristics?.forEach((c) => details.push({ label: c.label, value: c.value }))

  return (
    <div className="max-w-content mx-auto px-gutter py-12">
      <nav aria-label="Fil d'Ariane" className="font-sans text-sm text-slate/80 mb-8">
        <Link href="/products" className="hover:text-navy underline underline-offset-4">
          Catalogue
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        {product.category && product.categoryName && (
          <>
            <Link
              href={`/products?categorie=${encodeURIComponent(product.category)}`}
              className="hover:text-navy underline underline-offset-4"
            >
              {product.categoryName}
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
          </>
        )}
        <span className="text-navy">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ProductGallery images={product.images} name={product.name} />

        <div className="max-w-xl">
          <h1 className="text-2xl sm:text-3xl font-bold">{product.name}</h1>
          <p className="mt-4 font-sans text-xl text-navy">
            {formatPrice(product.price)}
          </p>

          {product.description && (
            <p className="mt-6 text-slate leading-body whitespace-pre-line">{product.description}</p>
          )}

          {details.length > 0 && (
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 font-sans text-sm border-t border-line pt-6">
              {details.map(({ label, value }) => (
                <div key={label} className="contents">
                  <dt className="text-slate/80">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AddToCartButton product={product} />
              <AskWhatsAppButton
                whatsapp={settings.whatsapp}
                name={product.name}
                price={product.price}
              />
            </div>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-24" aria-labelledby="similar-title">
          <h2 id="similar-title" className="text-xl font-bold mb-8">
            Vous aimerez aussi
          </h2>
          <ProductGrid products={similar} />
        </section>
      )}
    </div>
  )
}
