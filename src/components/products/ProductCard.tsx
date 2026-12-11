import Link from 'next/link'
import Image from 'next/image'
import { Product, ProductCategory } from '@/lib/types'
import Badge from '@/components/ui/Badge'

// Noms lisibles pour les catégories
const categoryLabel: Record<ProductCategory, string> = {
  table:   'Table',
  chaise:  'Chaise',
  armoire: 'Armoire',
  buffet:  'Buffet / Bibliothèque',
  lit:     'Lit',
  bureau:  'Bureau',
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col bg-ash rounded overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-1"
      aria-label={`Voir ${product.name}`}
    >
      {/* Image — 70% de la hauteur de la carte */}
      <div className="relative w-full" style={{ paddingBottom: '90%' }}>
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Indicateur rupture de stock */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-walnut/40 flex items-center justify-center">
            <span className="font-sans text-xs text-ash bg-walnut px-3 py-1 rounded">
              Sur commande uniquement
            </span>
          </div>
        )}
      </div>

      {/* Infos produit — 30% restant */}
      <div className="flex flex-col gap-2 p-4 flex-1 justify-between">
        <div>
          {product.category && <Badge>{categoryLabel[product.category]}</Badge>}
          <h3 className="font-display text-base font-bold text-walnut mt-2 leading-snug">
            {product.name}
          </h3>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-sans text-sm text-iron">
            {product.price.toLocaleString('fr-MA')} MAD
          </span>
          {product.craftTime && (
            <span className="font-sans text-2xs text-iron/60">{product.craftTime}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
