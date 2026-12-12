'use client'

import { useRouter } from 'next/navigation'
import { Category, Product, Settings } from '@/lib/types'
import AddProductForm from './AddProductForm'
import CategoryManager from './CategoryManager'
import ProductRow from './ProductRow'
import SettingsForm from './SettingsForm'

interface Props {
  products: Product[]
  categories: Category[]
  settings: Settings
}

export default function AdminPanel({ products, categories, settings }: Props) {
  const router = useRouter()

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.refresh()
  }

  // Nombre de meubles par catégorie
  const counts: Record<string, number> = {}
  products.forEach((p) => {
    if (p.category) counts[p.category] = (counts[p.category] ?? 0) + 1
  })

  return (
    <div className="max-w-content mx-auto px-gutter py-14">
      <div className="flex items-start justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Administration</h1>
          <p className="mt-2 text-slate">
            Organisez vos catégories, puis ajoutez vos meubles avec leurs photos, leur prix et leurs
            caractéristiques. Ils apparaissent tout de suite sur le site.
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="font-sans text-sm text-ocean underline underline-offset-4 whitespace-nowrap bg-paper/90 rounded px-3 py-1"
        >
          Se déconnecter
        </button>
      </div>

      <CategoryManager categories={categories} counts={counts} />

      <div className="mt-16">
        <SettingsForm settings={settings} />
      </div>

      <div className="mt-16">
        <AddProductForm categories={categories} />
      </div>

      <section className="mt-16" aria-labelledby="catalog-title">
        <h2 id="catalog-title" className="text-xl font-bold">
          Meubles en ligne ({products.length})
        </h2>
        {products.length === 0 ? (
          <p className="mt-4 text-slate">Aucun meuble pour l&apos;instant. Ajoutez le premier ci-dessus.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line max-w-3xl">
            {products.map((p) => (
              <ProductRow key={p.id} product={p} categories={categories} />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
