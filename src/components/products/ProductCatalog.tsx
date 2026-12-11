'use client'

import { useMemo, useState } from 'react'
import { Product, ProductCategory } from '@/lib/types'
import ProductFilter, { Category, SortOrder } from './ProductFilter'
import ProductGrid from './ProductGrid'

interface ProductCatalogProps {
  products: Product[]
}

// Filtrage et tri côté client ; l'ordre d'origine du tableau = « Nouveautés »
export default function ProductCatalog({ products }: ProductCatalogProps) {
  const [category, setCategory] = useState<Category>('all')
  const [sort, setSort] = useState<SortOrder>('default')

  const availableCategories = useMemo(() => {
    const found = new Set<ProductCategory>()
    products.forEach((p) => p.category && found.add(p.category))
    return Array.from(found)
  }, [products])

  const visible = useMemo(() => {
    const filtered =
      category === 'all' ? products : products.filter((p) => p.category === category)
    if (sort === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price)
    return filtered
  }, [products, category, sort])

  return (
    <>
      <ProductFilter
        availableCategories={availableCategories}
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
