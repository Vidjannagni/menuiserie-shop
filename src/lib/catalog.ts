// Stockage des meubles et des catégories — côté serveur uniquement.
// Les données sont écrites dans data/products.json et data/categories.json, les photos dans data/uploads/.
// Pour passer à une vraie base de données, remplacer ce fichier en gardant les mêmes fonctions.
import { promises as fs } from 'fs'
import path from 'path'
import { randomBytes } from 'crypto'
import { seedCategories, seedProducts } from './data'
import { Category, Product, ProductDetails } from './types'

const DATA_DIR = path.join(process.cwd(), 'data')
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json')
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json')

export const MEDIA_NAME = /^[a-f0-9]{32}\.(jpg|png|webp)$/

// File d'attente : une seule écriture à la fois pour ne pas corrompre les fichiers
let queue: Promise<unknown> = Promise.resolve()
export function serialize<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn)
  queue = run.catch(() => undefined)
  return run
}

export async function writeJson(file: string, data: unknown): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  // Nom unique : deux écritures simultanées (premier lancement) ne se marchent pas dessus
  const tmp = `${file}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`
  await fs.writeFile(tmp, JSON.stringify(data, null, 2))
  await fs.rename(tmp, file)
}

export async function readJson<T>(file: string, seed: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8')) as T
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e
    // Premier lancement : on part des données de démonstration
    await writeJson(file, seed)
    return seed
  }
}

const readProducts = () => readJson<Product[]>(PRODUCTS_FILE, seedProducts)
const readCategories = () => readJson<Category[]>(CATEGORIES_FILE, seedCategories)

function slugify(text: string, fallback: string): string {
  const slug = text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
  return slug || fallback
}

// Ajoute le nom de la catégorie ; une catégorie disparue est traitée comme « sans catégorie »
function hydrate(products: Product[], categories: Category[]): Product[] {
  const names = new Map(categories.map((c) => [c.id, c.name]))
  return products.map((p) => {
    const categoryName = p.category ? names.get(p.category) : undefined
    return { ...p, category: categoryName ? p.category : undefined, categoryName }
  })
}

// --- Lecture ---------------------------------------------------------------

export async function listCategories(): Promise<Category[]> {
  return readCategories()
}

export async function listProducts(): Promise<Product[]> {
  const [products, categories] = await Promise.all([readProducts(), readCategories()])
  return hydrate(products, categories)
}

export async function getProduct(id: string): Promise<Product | undefined> {
  return (await listProducts()).find((p) => p.id === id)
}

export async function getSimilarProducts(product: Product, count = 3): Promise<Product[]> {
  const others = (await listProducts()).filter((p) => p.id !== product.id)
  const sameCategory = product.category ? others.filter((p) => p.category === product.category) : []
  const rest = others.filter((p) => !sameCategory.includes(p))
  return [...sameCategory, ...rest].slice(0, count)
}

// Meubles mis en avant ; à défaut, les trois derniers ajoutés
export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await listProducts()
  const featured = all.filter((p) => p.featured)
  return (featured.length > 0 ? featured : all).slice(0, 3)
}

// --- Meubles : écriture ----------------------------------------------------

export interface NewProductInput {
  name: string
  price: number
  description: string
  featured: boolean
  images: string[]
  details: ProductDetails
}

export function createProduct(input: NewProductInput): Promise<Product> {
  return serialize(async () => {
    const list = await readProducts()
    const product: Product = {
      id: `${slugify(input.name, 'meuble')}-${randomBytes(3).toString('hex')}`,
      name: input.name,
      price: input.price,
      description: input.description,
      images: input.images,
      featured: input.featured,
      inStock: true,
      ...input.details,
    }
    // Les nouveaux meubles apparaissent en premier
    await writeJson(PRODUCTS_FILE, [product, ...list])
    return product
  })
}

// Une valeur `undefined` efface le champ
export type ProductPatch = Partial<
  Pick<Product, 'name' | 'price' | 'description' | 'featured'> & ProductDetails
>

export function updateProduct(id: string, patch: ProductPatch): Promise<Product | undefined> {
  return serialize(async () => {
    const list = await readProducts()
    const index = list.findIndex((p) => p.id === id)
    if (index === -1) return undefined
    const updated = { ...list[index], ...patch }
    list[index] = updated
    await writeJson(PRODUCTS_FILE, list)
    return updated
  })
}

export function deleteProduct(id: string): Promise<boolean> {
  return serialize(async () => {
    const list = await readProducts()
    const target = list.find((p) => p.id === id)
    if (!target) return false
    await writeJson(
      PRODUCTS_FILE,
      list.filter((p) => p.id !== id)
    )
    // Supprime les photos téléversées (pas les images du dossier public)
    for (const src of target.images) {
      const name = src.startsWith('/media/') ? src.slice('/media/'.length) : ''
      if (MEDIA_NAME.test(name)) await fs.rm(path.join(UPLOAD_DIR, name), { force: true })
    }
    return true
  })
}

// --- Catégories : écriture -------------------------------------------------

export type CategoryResult = { category: Category } | { error: string; status: number }

const sameName = (a: string, b: string) => a.localeCompare(b, 'fr', { sensitivity: 'base' }) === 0

export function createCategory(name: string): Promise<CategoryResult> {
  return serialize(async () => {
    const categories = await readCategories()
    if (categories.some((c) => sameName(c.name, name))) {
      return { error: 'Cette catégorie existe déjà.', status: 409 }
    }
    const base = slugify(name, 'categorie')
    let id = base
    for (let n = 2; categories.some((c) => c.id === id); n++) id = `${base}-${n}`
    const category = { id, name }
    await writeJson(CATEGORIES_FILE, [...categories, category])
    return { category }
  })
}

export function renameCategory(id: string, name: string): Promise<CategoryResult> {
  return serialize(async () => {
    const categories = await readCategories()
    const target = categories.find((c) => c.id === id)
    if (!target) return { error: 'Catégorie introuvable.', status: 404 }
    if (categories.some((c) => c.id !== id && sameName(c.name, name))) {
      return { error: 'Cette catégorie existe déjà.', status: 409 }
    }
    const category = { id, name }
    await writeJson(
      CATEGORIES_FILE,
      categories.map((c) => (c.id === id ? category : c))
    )
    return { category }
  })
}

// Les meubles de la catégorie supprimée passent « sans catégorie » ; aucun meuble n'est supprimé
export function deleteCategory(id: string): Promise<{ removed: boolean; detached: number }> {
  return serialize(async () => {
    const categories = await readCategories()
    if (!categories.some((c) => c.id === id)) return { removed: false, detached: 0 }
    const products = await readProducts()
    let detached = 0
    const next = products.map((p) => {
      if (p.category !== id) return p
      detached++
      return { ...p, category: undefined }
    })
    if (detached > 0) await writeJson(PRODUCTS_FILE, next)
    await writeJson(
      CATEGORIES_FILE,
      categories.filter((c) => c.id !== id)
    )
    return { removed: true, detached }
  })
}

// --- Images ----------------------------------------------------------------

// Reconnaît le vrai format d'après le contenu du fichier, pas d'après son nom
export function detectImage(buf: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg'
  if (buf.length > 12 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return 'png'
  if (buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP')
    return 'webp'
  return null
}

export async function saveImage(buf: Buffer, ext: 'jpg' | 'png' | 'webp'): Promise<string> {
  await fs.mkdir(UPLOAD_DIR, { recursive: true })
  const name = `${randomBytes(16).toString('hex')}.${ext}`
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf)
  return `/media/${name}`
}

export async function readImage(name: string): Promise<Buffer | null> {
  if (!MEDIA_NAME.test(name)) return null
  try {
    return await fs.readFile(path.join(UPLOAD_DIR, name))
  } catch {
    return null
  }
}
