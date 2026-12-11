import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { createProduct, detectImage, saveImage } from '@/lib/catalog'
import {
  MAX_DESCRIPTION_LENGTH,
  MAX_IMAGES,
  MAX_IMAGE_BYTES,
  MAX_IMAGE_MB,
  MAX_NAME_LENGTH,
  MAX_PRICE,
} from '@/lib/limits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status })
}

// Ajoute un meuble : nom, prix, description facultative et 1 à 8 photos
export async function POST(req: Request) {
  if (!isAdmin()) return fail('Session expirée. Reconnectez-vous.', 401)

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return fail('Requête invalide.')
  }

  const name = String(form.get('name') ?? '').trim()
  const description = String(form.get('description') ?? '').trim()
  const price = Number(form.get('price'))
  const featured = form.get('featured') === 'true'
  const files = form.getAll('images').filter((f): f is File => f instanceof File && f.size > 0)

  if (!name || name.length > MAX_NAME_LENGTH) return fail('Indiquez un nom de meuble (120 caractères maximum).')
  if (!Number.isInteger(price) || price < 1 || price > MAX_PRICE) {
    return fail('Indiquez un prix en MAD, en nombre entier supérieur à 0.')
  }
  if (description.length > MAX_DESCRIPTION_LENGTH) return fail('La description est trop longue.')
  if (files.length === 0) return fail('Ajoutez au moins une photo.')
  if (files.length > MAX_IMAGES) return fail(`Ajoutez ${MAX_IMAGES} photos au maximum.`)

  // Tout est vérifié avant d'écrire quoi que ce soit sur le disque
  const checked: { buf: Buffer; ext: 'jpg' | 'png' | 'webp' }[] = []
  for (const file of files) {
    if (file.size > MAX_IMAGE_BYTES) return fail(`« ${file.name} » dépasse ${MAX_IMAGE_MB} Mo.`)
    const buf = Buffer.from(await file.arrayBuffer())
    const ext = detectImage(buf)
    if (!ext) return fail(`« ${file.name} » n'est pas une image JPG, PNG ou WebP.`)
    checked.push({ buf, ext })
  }

  const images: string[] = []
  for (const { buf, ext } of checked) images.push(await saveImage(buf, ext))

  const product = await createProduct({ name, price, description, featured, images })
  return NextResponse.json({ product }, { status: 201 })
}
