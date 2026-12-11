// Vérification des champs d'un meuble — utilisée par les routes d'API (serveur).
import {
  MAX_CHARACTERISTICS,
  MAX_CHARACTERISTIC_LABEL,
  MAX_CHARACTERISTIC_VALUE,
  MAX_CRAFT_TIME_LENGTH,
  MAX_DIMENSION_CM,
  MAX_MATERIAL_LENGTH,
} from './limits'
import { Characteristic, Dimensions, ProductDetails } from './types'

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string }

function text(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim() : ''
}

function parseDimensions(raw: unknown): Parsed<Dimensions | undefined> {
  if (raw === null || raw === undefined) return { ok: true, value: undefined }
  if (typeof raw !== 'object') return { ok: false, error: 'Dimensions invalides.' }
  const source = raw as Record<string, unknown>
  const keys = ['width', 'depth', 'height'] as const
  const strings = keys.map((k) => String(source[k] ?? '').trim().replace(',', '.'))

  if (strings.every((s) => s === '')) return { ok: true, value: undefined }
  if (strings.some((s) => s === '')) {
    return { ok: false, error: 'Renseignez les trois dimensions (largeur, profondeur, hauteur) ou aucune.' }
  }
  const numbers = strings.map(Number)
  if (numbers.some((n) => !Number.isFinite(n) || n <= 0 || n > MAX_DIMENSION_CM)) {
    return { ok: false, error: `Chaque dimension doit être comprise entre 0 et ${MAX_DIMENSION_CM} cm.` }
  }
  const [width, depth, height] = numbers.map((n) => Math.round(n * 10) / 10)
  return { ok: true, value: { width, depth, height } }
}

function parseCharacteristics(raw: unknown): Parsed<Characteristic[] | undefined> {
  if (raw === null || raw === undefined) return { ok: true, value: undefined }
  if (!Array.isArray(raw)) return { ok: false, error: 'Caractéristiques invalides.' }

  const rows: Characteristic[] = []
  for (const item of raw) {
    const label = text((item as Record<string, unknown> | null)?.label)
    const value = text((item as Record<string, unknown> | null)?.value)
    if (!label && !value) continue // ligne vide ignorée
    if (!label || !value) {
      return { ok: false, error: 'Chaque caractéristique a besoin d’un nom et d’une valeur.' }
    }
    if (label.length > MAX_CHARACTERISTIC_LABEL || value.length > MAX_CHARACTERISTIC_VALUE) {
      return { ok: false, error: 'Une caractéristique est trop longue.' }
    }
    rows.push({ label, value })
  }
  if (rows.length > MAX_CHARACTERISTICS) {
    return { ok: false, error: `Ajoutez ${MAX_CHARACTERISTICS} caractéristiques au maximum.` }
  }
  return { ok: true, value: rows.length > 0 ? rows : undefined }
}

// Ne traite que les champs présents dans `body` : un champ vide ou null efface la valeur existante.
export function parseDetailFields(
  body: Record<string, unknown>,
  categoryIds: Set<string>
): Parsed<ProductDetails> {
  const out: ProductDetails = {}

  if ('category' in body) {
    const id = text(body.category)
    if (id && !categoryIds.has(id)) return { ok: false, error: 'Cette catégorie n’existe pas.' }
    out.category = id || undefined
  }
  if ('material' in body) {
    const material = text(body.material)
    if (material.length > MAX_MATERIAL_LENGTH) return { ok: false, error: 'Le matériau est trop long.' }
    out.material = material || undefined
  }
  if ('craftTime' in body) {
    const craftTime = text(body.craftTime)
    if (craftTime.length > MAX_CRAFT_TIME_LENGTH) return { ok: false, error: 'Le délai de fabrication est trop long.' }
    out.craftTime = craftTime || undefined
  }
  if ('dimensions' in body) {
    const dims = parseDimensions(body.dimensions)
    if (!dims.ok) return dims
    out.dimensions = dims.value
  }
  if ('characteristics' in body) {
    const chars = parseCharacteristics(body.characteristics)
    if (!chars.ok) return chars
    out.characteristics = chars.value
  }
  return { ok: true, value: out }
}
