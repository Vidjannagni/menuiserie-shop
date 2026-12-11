'use client'

import { Category } from '@/lib/types'
import clsx from 'clsx'

// null = toutes les catégories
export type CategoryFilter = string | null
export type SortOrder = 'default' | 'price-asc' | 'price-desc'

const sortOptions: { value: SortOrder; label: string }[] = [
  { value: 'default', label: 'Nouveautés' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
]

interface ProductFilterProps {
  // Catégories qui contiennent au moins un meuble
  categories: Category[]
  activeCategory: CategoryFilter
  activeSortOrder: SortOrder
  onCategoryChange: (c: CategoryFilter) => void
  onSortChange: (s: SortOrder) => void
}

export default function ProductFilter({
  categories,
  activeCategory,
  activeSortOrder,
  onCategoryChange,
  onSortChange,
}: ProductFilterProps) {
  const options: { value: CategoryFilter; label: string }[] = [
    { value: null, label: 'Tout' },
    ...categories.map((c) => ({ value: c.id, label: c.name })),
  ]

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
      {/* Filtres catégorie : masqués tant qu'aucun meuble n'a de catégorie */}
      {categories.length > 0 ? (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
          {options.map(({ value, label }) => (
            <button
              key={value ?? 'all'}
              onClick={() => onCategoryChange(value)}
              className={clsx(
                'px-4 py-1.5 rounded font-sans text-xs transition-colors duration-150',
                activeCategory === value
                  ? 'bg-navy text-white'
                  : 'bg-line/40 text-slate hover:bg-line'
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
        <label htmlFor="sort-select" className="font-sans text-xs text-slate/80 whitespace-nowrap">
          Trier par
        </label>
        <select
          id="sort-select"
          value={activeSortOrder}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="bg-frost border border-line text-slate font-sans text-xs px-3 py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-ocean"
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
