'use client'

import { useRouter } from 'next/navigation'
import { Product } from '@/lib/types'
import AddProductForm from './AddProductForm'
import ProductRow from './ProductRow'

export default function AdminPanel({ products }: { products: Product[] }) {
  const router = useRouter()

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.refresh()
  }

  return (
    <div className="max-w-content mx-auto px-gutter py-14">
      <div className="flex items-start justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Administration</h1>
          <p className="mt-2 text-iron">
            Ajoutez vos meubles avec leurs photos et leur prix. Ils apparaissent tout de suite sur
            le site.
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="font-sans text-sm text-teak underline underline-offset-4 whitespace-nowrap"
        >
          Se déconnecter
        </button>
      </div>

      <AddProductForm />

      <section className="mt-16" aria-labelledby="catalog-title">
        <h2 id="catalog-title" className="text-xl font-bold">
          Meubles en ligne ({products.length})
        </h2>
        {products.length === 0 ? (
          <p className="mt-4 text-iron">Aucun meuble pour l&apos;instant. Ajoutez le premier ci-dessus.</p>
        ) : (
          <ul className="mt-4 divide-y divide-grain max-w-3xl">
            {products.map((p) => (
              <ProductRow key={p.id} product={p} />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
