import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product } from '@/lib/types'

interface CartStore {
  items: CartItem[]
  // Total calculé
  total: number
  // Actions
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

function computeTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
}

// Le panier est sauvegardé dans le navigateur ; la lecture se fait après le premier rendu
// (skipHydration) pour éviter un écart entre serveur et client.
export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
  items: [],
  total: 0,

  addItem: (product, quantity = 1) =>
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id)
      let newItems: CartItem[]

      if (existing) {
        // Augmenter la quantité si déjà présent
        newItems = state.items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      } else {
        newItems = [...state.items, { product, quantity }]
      }

      return { items: newItems, total: computeTotal(newItems) }
    }),

  removeItem: (productId) =>
    set((state) => {
      const newItems = state.items.filter((i) => i.product.id !== productId)
      return { items: newItems, total: computeTotal(newItems) }
    }),

  updateQuantity: (productId, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        // Supprimer si quantité nulle
        const newItems = state.items.filter((i) => i.product.id !== productId)
        return { items: newItems, total: computeTotal(newItems) }
      }
      const newItems = state.items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
      return { items: newItems, total: computeTotal(newItems) }
    }),

  clearCart: () => set({ items: [], total: 0 }),
    }),
    { name: 'atelier-bois-cart', skipHydration: true }
  )
)
