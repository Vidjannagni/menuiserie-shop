'use client'

import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Product } from '@/lib/types'
import { useCartStore } from '@/store/cart'

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)
  const [added, setAdded] = useState(false)

  // Retour visuel temporaire après l'ajout
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(t)
  }, [added])

  return (
    <div>
      <Button
        size="lg"
        className="w-full sm:w-auto"
        onClick={() => {
          addItem(product)
          setAdded(true)
        }}
      >
        {added ? (
          <>
            <Check size={18} className="mr-2" aria-hidden="true" />
            Ajouté au panier
          </>
        ) : (
          'Ajouter au panier'
        )}
      </Button>
      <p className="sr-only" aria-live="polite">
        {added ? `${product.name} ajouté au panier` : ''}
      </p>
    </div>
  )
}
