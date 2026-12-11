import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductById, getSimilarProducts, products } from '@/lib/data'
import AddToCartButton from '@/components/products/AddToCartButton'
import ProductGrid from '@/components/products/ProductGrid'
import Badge from '@/components/ui/Badge'

interface PageProps {
  params: { id: string }
}

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const product = getProductById(params.id)
  return product
    ? { title: product.name, description: product.description }
    : { title: 'Meuble introuvable' }
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductById(params.id)
  if (!product) notFound()

  const similar = getSimilarProducts(product)
  const { width, height, depth } = product.dimensions

  return (
    <div className="max-w-content mx-auto px-gutter py-12">
      <nav aria-label="Fil d'Ariane" className="font-sans text-sm text-iron/70 mb-8">
        <Link href="/products" className="hover:text-walnut underline underline-offset-4">
          Catalogue
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-walnut">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="relative aspect-[4/5] bg-ash rounded overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="max-w-xl">
          <Badge>{product.category}</Badge>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold">{product.name}</h1>
          <p className="mt-4 font-sans text-xl text-walnut">
            {product.price.toLocaleString('fr-MA')} MAD
          </p>

          <p className="mt-6 text-iron leading-body">{product.description}</p>

          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 font-sans text-sm border-t border-grain pt-6">
            <dt className="text-iron/70">Matériau</dt>
            <dd>{product.material}</dd>
            <dt className="text-iron/70">Dimensions</dt>
            <dd>
              {width} × {depth} × {height} cm
              <span className="block text-xs text-iron/60">largeur × profondeur × hauteur</span>
            </dd>
            <dt className="text-iron/70">Fabrication</dt>
            <dd>{product.craftTime}</dd>
            <dt className="text-iron/70">Disponibilité</dt>
            <dd>{product.inStock ? 'Fabriqué à la commande' : 'Sur commande uniquement'}</dd>
          </dl>

          <div className="mt-8">
            <AddToCartButton product={product} />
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
