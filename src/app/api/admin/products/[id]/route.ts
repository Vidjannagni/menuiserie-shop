import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { ProductPatch, deleteProduct, updateProduct } from '@/lib/catalog'
import { MAX_DESCRIPTION_LENGTH, MAX_NAME_LENGTH, MAX_PRICE } from '@/lib/limits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

interface Ctx {
  params: { id: string }
}

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status })
}

// Modifie le nom, le prix, la description ou la mise en avant d'un meuble
export async function PATCH(req: Request, { params }: Ctx) {
  if (!isAdmin()) return fail('Session expirée. Reconnectez-vous.', 401)

  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return fail('Requête invalide.')
  }

  const patch: ProductPatch = {}
  if ('name' in body) {
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    if (!name || name.length > MAX_NAME_LENGTH) return fail('Indiquez un nom de meuble (120 caractères maximum).')
    patch.name = name
  }
  if ('price' in body) {
    const price = Number(body.price)
    if (!Number.isInteger(price) || price < 1 || price > MAX_PRICE) {
      return fail('Indiquez un prix en MAD, en nombre entier supérieur à 0.')
    }
    patch.price = price
  }
  if ('description' in body) {
    const description = typeof body.description === 'string' ? body.description.trim() : ''
    if (description.length > MAX_DESCRIPTION_LENGTH) return fail('La description est trop longue.')
    patch.description = description
  }
  if ('featured' in body) patch.featured = body.featured === true

  const product = await updateProduct(params.id, patch)
  if (!product) return fail('Meuble introuvable.', 404)
  return NextResponse.json({ product })
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!isAdmin()) return fail('Session expirée. Reconnectez-vous.', 401)
  const removed = await deleteProduct(params.id)
  if (!removed) return fail('Meuble introuvable.', 404)
  return NextResponse.json({ ok: true })
}
