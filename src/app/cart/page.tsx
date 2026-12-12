'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/format'

export default function CartPage() {
  const { items, total, updateQuantity, removeItem } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [notice, setNotice] = useState(false)

  // Évite l'écart serveur/client : le panier vit dans le navigateur
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="max-w-content mx-auto px-gutter py-14 min-h-[50vh]" />

  if (items.length === 0) {
    return (
      <div className="max-w-content mx-auto px-gutter py-24">
        <h1 className="text-2xl sm:text-3xl font-bold">Votre panier est vide</h1>
        <p className="mt-3 text-slate max-w-prose">
          Parcourez le catalogue et ajoutez les meubles qui vous plaisent.
        </p>
        <Link
          href="/products"
          className="inline-flex mt-8 px-6 py-3 text-sm font-medium rounded bg-navy text-white hover:bg-slate transition-colors"
        >
          Voir le catalogue
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-content mx-auto px-gutter py-14">
      <h1 className="text-2xl sm:text-3xl font-bold mb-10">Panier</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <ul className="lg:col-span-2 divide-y divide-line">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-5 py-6 first:pt-0">
              <Link
                href={`/products/${product.id}`}
                className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 bg-frost border border-line rounded overflow-hidden"
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </Link>

              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link
                      href={`/products/${product.id}`}
                      className="font-display font-bold text-navy hover:text-ocean"
                    >
                      {product.name}
                    </Link>
                    {product.craftTime && (
                      <p className="font-sans text-xs text-slate/80 mt-1">
                        Fabrication : {product.craftTime}
                      </p>
                    )}
                  </div>
                  <p className="font-sans text-sm text-navy whitespace-nowrap">
                    {formatPrice(product.price * quantity)}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="inline-flex items-center border border-line rounded">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="p-2 text-slate hover:text-navy"
                      aria-label={`Retirer une unité de ${product.name}`}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-sans text-sm" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="p-2 text-slate hover:text-navy"
                      aria-label={`Ajouter une unité de ${product.name}`}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="inline-flex items-center gap-1.5 font-sans text-xs text-slate/80 hover:text-navy"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Retirer du panier
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="bg-frost border border-line rounded p-6 h-fit" aria-labelledby="summary-title">
          <h2 id="summary-title" className="font-display text-lg font-bold">
            Récapitulatif
          </h2>
          <div className="mt-5 flex justify-between font-sans text-sm">
            <span className="text-slate">Sous-total</span>
            <span className="text-navy font-medium">{formatPrice(total)}</span>
          </div>
          <p className="mt-2 font-sans text-xs text-slate/80">
            Livraison calculée à la confirmation de la commande.
          </p>
          <Button className="w-full mt-6" size="lg" onClick={() => setNotice(true)}>
            Passer commande
          </Button>
          {notice && (
            <p className="mt-4 font-sans text-xs text-slate" role="status">
              Le paiement en ligne n&apos;est pas encore disponible. Contactez l&apos;atelier pour
              finaliser votre commande.
            </p>
          )}
        </aside>
      </div>
    </div>
  )
}
