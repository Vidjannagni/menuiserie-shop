'use client'

import { ProductCategory } from '@/lib/types'
import clsx from 'clsx'

export type Category = ProductCategory | 'all'
export type SortOrder = 'default' | 'price-asc' | 'price-desc'

const categoryLabels: Record<ProductCategory, string> = {
  table: 'Tables',
  chaise: 'Chaises',
  armoire: 'Armoires',
  buffet: 'Buffets & bibliothèques',
  lit: 'Lits',
  bureau: 'Bureaux',
}

const sortOptions: { value: SortOrder; label: string }[] = [
  { value: 'default', label: 'Nouveautés' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
]

interface ProductFilterProps {
  // Catégories réellement utilisées par au moins un meuble
  availableCategories: ProductCategory[]
  activeCategory: Category
  activeSortOrder: SortOrder
  onCategoryChange: (c: Category) => void
  onSortChange: (s: SortOrder) => void
}

export default function ProductFilter({
  availableCategories,
  activeCategory,
  activeSortOrder,
  onCategoryChange,
  onSortChange,
}: ProductFilterProps) {
  const categories: { value: Category; label: string }[] = [
    { value: 'all', label: 'Tout' },
    ...availableCategories.map((value) => ({ value, label: categoryLabels[value] })),
  ]

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
      {/* Filtres catégorie : masqués tant qu'aucun meuble n'a de catégorie */}
      {availableCategories.length > 0 ? (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
          {categories.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onCategoryChange(value)}
              className={clsx(
                'px-4 py-1.5 rounded font-sans text-xs transition-colors duration-150',
                activeCategory === value
                  ? 'bg-teak text-ash'
                  : 'bg-grain/40 text-iron hover:bg-grain'
              )}
              aria-pressed={activeCategory === value}
            >
              {label}
            </button>
          ))}
        </div>
      ) : (
        <span />
      )}

      {/* Tri */}
      <div className="flex items-center gap-2">
        <label htmlFor="sort-select" className="font-sans text-xs text-iron/60 whitespace-nowrap">
          Trier par
        </label>
        <select
          id="sort-select"
          value={activeSortOrder}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="bg-ash border border-grain text-iron font-sans text-xs px-3 py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-teak"
        >
          {sortOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
