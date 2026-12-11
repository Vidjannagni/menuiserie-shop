'use client'

import { Plus, X } from 'lucide-react'
import { MAX_CHARACTERISTICS } from '@/lib/limits'
import { Category, Product } from '@/lib/types'

// Champs facultatifs d'un meuble, partagés entre le formulaire d'ajout et la modification
export interface DetailsState {
  category: string
  material: string
  craftTime: string
  width: string
  depth: string
  height: string
  characteristics: { label: string; value: string }[]
}

export function emptyDetails(): DetailsState {
  return { category: '', material: '', craftTime: '', width: '', depth: '', height: '', characteristics: [] }
}

export function detailsFromProduct(p: Product): DetailsState {
  return {
    category: p.category ?? '',
    material: p.material ?? '',
    craftTime: p.craftTime ?? '',
    width: p.dimensions ? String(p.dimensions.width) : '',
    depth: p.dimensions ? String(p.dimensions.depth) : '',
    height: p.dimensions ? String(p.dimensions.height) : '',
    characteristics: (p.characteristics ?? []).map((c) => ({ ...c })),
  }
}

// Format attendu par les routes d'API (voir lib/validation.ts)
export function detailsToPayload(d: DetailsState) {
  return {
    category: d.category,
    material: d.material,
    craftTime: d.craftTime,
    dimensions: { width: d.width, depth: d.depth, height: d.height },
    characteristics: d.characteristics,
  }
}

const field =
  'mt-1 w-full bg-sand border border-grain rounded px-3 py-1.5 font-sans text-sm text-walnut'
const label = 'font-sans text-sm text-iron'

interface Props {
  value: DetailsState
  onChange: (next: DetailsState) => void
  categories: Category[]
  idPrefix: string
}

export default function ProductDetailsFields({ value, onChange, categories, idPrefix }: Props) {
  const set = <K extends keyof DetailsState>(key: K, v: DetailsState[K]) => onChange({ ...value, [key]: v })

  const setRow = (index: number, key: 'label' | 'value', v: string) =>
    set(
      'characteristics',
      value.characteristics.map((row, i) => (i === index ? { ...row, [key]: v } : row))
    )

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor={`${idPrefix}-category`} className={label}>
          Catégorie
        </label>
        <select
          id={`${idPrefix}-category`}
          value={value.category}
          onChange={(e) => set('category', e.target.value)}
          className={field}
        >
          <option value="">Sans catégorie</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {categories.length === 0 && (
          <p className="mt-1 font-sans text-xs text-iron/70">
            Aucune catégorie pour l&apos;instant. Créez-en une dans la section Catégories.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idPrefix}-material`} className={label}>
            Matériau
          </label>
          <input
            id={`${idPrefix}-material`}
            maxLength={120}
            placeholder="Teck massif, huile naturelle"
            value={value.material}
            onChange={(e) => set('material', e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-craft`} className={label}>
            Délai de fabrication
          </label>
          <input
            id={`${idPrefix}-craft`}
            maxLength={60}
            placeholder="3 à 4 semaines"
            value={value.craftTime}
            onChange={(e) => set('craftTime', e.target.value)}
            className={field}
          />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Dimensions en cm</legend>
        <div className="mt-1 grid grid-cols-3 gap-3">
          {(
            [
              ['width', 'Largeur'],
              ['depth', 'Profondeur'],
              ['height', 'Hauteur'],
            ] as const
          ).map(([key, text]) => (
            <div key={key}>
              <label htmlFor={`${idPrefix}-${key}`} className="font-sans text-xs text-iron/70">
                {text}
              </label>
              <input
                id={`${idPrefix}-${key}`}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={value[key]}
                onChange={(e) => set(key, e.target.value)}
                className={field}
              />
            </div>
          ))}
        </div>
        <p className="mt-1 font-sans text-xs text-iron/60">Renseignez les trois dimensions, ou aucune.</p>
      </fieldset>

      <fieldset>
        <legend className={label}>Autres caractéristiques</legend>
        {value.characteristics.length > 0 && (
          <ul className="mt-1 space-y-2">
            {value.characteristics.map((row, i) => (
              <li key={i} className="flex gap-2 items-center">
                <input
                  aria-label={`Nom de la caractéristique ${i + 1}`}
                  placeholder="Finition"
                  maxLength={60}
                  value={row.label}
                  onChange={(e) => setRow(i, 'label', e.target.value)}
                  className="w-2/5 bg-sand border border-grain rounded px-3 py-1.5 font-sans text-sm text-walnut"
                />
                <input
                  aria-label={`Valeur de la caractéristique ${i + 1}`}
                  placeholder="Huile naturelle"
                  maxLength={200}
                  value={row.value}
                  onChange={(e) => setRow(i, 'value', e.target.value)}
                  className="flex-1 bg-sand border border-grain rounded px-3 py-1.5 font-sans text-sm text-walnut"
                />
                <button
                  type="button"
                  onClick={() =>
                    set(
                      'characteristics',
                      value.characteristics.filter((_, j) => j !== i)
                    )
                  }
                  className="p-1.5 text-iron hover:text-walnut"
                  aria-label={`Retirer la caractéristique ${i + 1}`}
                >
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
        {value.characteristics.length < MAX_CHARACTERISTICS && (
          <button
            type="button"
            onClick={() => set('characteristics', [...value.characteristics, { label: '', value: '' }])}
            className="mt-2 inline-flex items-center gap-1.5 font-sans text-sm text-teak underline underline-offset-4"
          >
            <Plus size={14} aria-hidden="true" />
            Ajouter une caractéristique
          </button>
        )}
      </fieldset>
    </div>
  )
}
