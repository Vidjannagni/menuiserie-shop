'use client'

import { useMemo, useState } from 'react'
import { Category, Product } from '@/lib/types'
import ProductFilter, { CategoryFilter, SortOrder } from './ProductFilter'
import ProductGrid from './ProductGrid'

interface ProductCatalogProps {
  products: Product[]
  // Catégorie à afficher d'abord (paramètre ?categorie= de l'adresse)
  initialCategory?: string
}

// Filtrage et tri côté client ; l'ordre d'origine du tableau = « Nouveautés »
export default function ProductCatalog({ products, initialCategory }: ProductCatalogProps) {
  // Seules les catégories qui contiennent des meubles sont proposées
  const categories = useMemo<Category[]>(() => {
    const found = new Map<string, string>()
    products.forEach((p) => p.category && p.categoryName && found.set(p.category, p.categoryName))
    return Array.from(found, ([id, name]) => ({ id, name })).sort((a, b) =>
      a.name.localeCompare(b.name, 'fr')
    )
  }, [products])

  const [category, setCategory] = useState<CategoryFilter>(
    initialCategory && categories.some((c) => c.id === initialCategory) ? initialCategory : null
  )
  const [sort, setSort] = useState<SortOrder>('default')

  const visible = useMemo(() => {
    const filtered = category === null ? products : products.filter((p) => p.category === category)
    if (sort === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price)
    return filtered
  }, [products, category, sort])

  return (
    <>
      <ProductFilter
        categories={categories}
        activeCategory={category}
        activeSortOrder={sort}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />
      <p className="sr-only" aria-live="polite">
        {visible.length} meuble{visible.length > 1 ? 's' : ''} affiché{visible.length > 1 ? 's' : ''}
      </p>
      <ProductGrid products={visible} />
    </>
  )
}
