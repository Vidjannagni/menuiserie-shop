'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/format'
import { buildOrderMessage, whatsappUrl } from '@/lib/contact'

export default function CartPage() {
  const { items, total, updateQuantity, removeItem } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [whatsapp, setWhatsapp] = useState('')

  // Évite l'écart serveur/client : le panier vit dans le navigateur
  useEffect(() => setMounted(true), [])

  // Numéro WhatsApp de l'atelier (modifiable dans l'administration)
  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((s: { whatsapp?: string }) => setWhatsapp(s.whatsapp ?? ''))
      .catch(() => undefined)
  }, [])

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
          {whatsapp ? (
            <a
              href={whatsappUrl(
                whatsapp,
                buildOrderMessage(
                  items.map(({ product, quantity }) => ({
                    name: product.name,
                    price: product.price,
                    quantity,
                    url: `${window.location.origin}/products/${product.id}`,
                  })),
                  total
                )
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded bg-navy px-8 py-4 font-sans text-base font-medium text-white transition-colors hover:bg-ocean focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Commander sur WhatsApp
            </a>
          ) : (
            <p className="mt-6 font-sans text-xs text-slate">Chargement du contact de l&apos;atelier…</p>
          )}
          <p className="mt-3 font-sans text-xs text-slate/80">
            Votre panier s&apos;écrit dans un message que vous envoyez à l&apos;atelier. L&apos;atelier
            confirme le prix, le délai et la livraison, puis vous indique comment payer.
          </p>
        </aside>
      </div>
    </div>
  )
}
