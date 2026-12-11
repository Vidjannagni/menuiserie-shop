// Stockage des meubles — côté serveur uniquement.
// Les meubles sont écrits dans data/products.json et les photos dans data/uploads/.
// Pour passer à une vraie base de données, remplacer ce fichier en gardant les mêmes fonctions.
import { promises as fs } from 'fs'
import path from 'path'
import { randomBytes } from 'crypto'
import { seedProducts } from './data'
import { Product } from './types'

const DATA_DIR = path.join(process.cwd(), 'data')
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')
const DB_FILE = path.join(DATA_DIR, 'products.json')

export const MEDIA_NAME = /^[a-f0-9]{32}\.(jpg|png|webp)$/

// File d'attente : une seule écriture à la fois pour ne pas corrompre le fichier
let queue: Promise<unknown> = Promise.resolve()
function serialize<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn)
  queue = run.catch(() => undefined)
  return run
}

async function writeAll(list: Product[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  const tmp = `${DB_FILE}.${process.pid}.tmp`
  await fs.writeFile(tmp, JSON.stringify(list, null, 2))
  await fs.rename(tmp, DB_FILE)
}

async function readAll(): Promise<Product[]> {
  try {
    return JSON.parse(await fs.readFile(DB_FILE, 'utf8')) as Product[]
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e
    // Premier lancement : on part des meubles de démonstration
    await writeAll(seedProducts)
    return seedProducts
  }
}

function slugify(text: string): string {
  const slug = text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
  return slug || 'meuble'
}

// --- Lecture ---------------------------------------------------------------

export async function listProducts(): Promise<Product[]> {
  return readAll()
}

export async function getProduct(id: string): Promise<Product | undefined> {
  return (await readAll()).find((p) => p.id === id)
}

export async function getSimilarProducts(product: Product, count = 3): Promise<Product[]> {
  const others = (await readAll()).filter((p) => p.id !== product.id)
  const sameCategory = product.category ? others.filter((p) => p.category === product.category) : []
  const rest = others.filter((p) => !sameCategory.includes(p))
  return [...sameCategory, ...rest].slice(0, count)
}

// Meubles mis en avant ; à défaut, les trois derniers ajoutés
export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await readAll()
  const featured = all.filter((p) => p.featured)
  return (featured.length > 0 ? featured : all).slice(0, 3)
}

// --- Écriture --------------------------------------------------------------

export interface NewProductInput {
  name: string
  price: number
  description: string
  featured: boolean
  images: string[]
}

export function createProduct(input: NewProductInput): Promise<Product> {
  return serialize(async () => {
    const list = await readAll()
    const product: Product = {
      id: `${slugify(input.name)}-${randomBytes(3).toString('hex')}`,
      name: input.name,
      price: input.price,
      description: input.description,
      images: input.images,
      featured: input.featured,
      inStock: true,
    }
    // Les nouveaux meubles apparaissent en premier
    await writeAll([product, ...list])
    return product
  })
}

export type ProductPatch = Partial<Pick<Product, 'name' | 'price' | 'description' | 'featured'>>

export function updateProduct(id: string, patch: ProductPatch): Promise<Product | undefined> {
  return serialize(async () => {
    const list = await readAll()
    const index = list.findIndex((p) => p.id === id)
    if (index === -1) return undefined
    const updated = { ...list[index], ...patch }
    list[index] = updated
    await writeAll(list)
    return updated
  })
}

export function deleteProduct(id: string): Promise<boolean> {
  return serialize(async () => {
    const list = await readAll()
    const target = list.find((p) => p.id === id)
    if (!target) return false
    await writeAll(list.filter((p) => p.id !== id))
    // Supprime les photos téléversées (pas les images du dossier public)
    for (const src of target.images) {
      const name = src.startsWith('/media/') ? src.slice('/media/'.length) : ''
      if (MEDIA_NAME.test(name)) await fs.rm(path.join(UPLOAD_DIR, name), { force: true })
    }
    return true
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
