import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { deleteCategory, renameCategory } from '@/lib/catalog'
import { MAX_CATEGORY_NAME } from '@/lib/limits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

interface Ctx {
  params: { id: string }
}

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status })
}

// Renomme une catégorie : { name }
export async function PATCH(req: Request, { params }: Ctx) {
  if (!isAdmin()) return fail('Session expirée. Reconnectez-vous.', 401)

  let name = ''
  try {
    const body = (await req.json()) as { name?: unknown }
    name = typeof body.name === 'string' ? body.name.trim() : ''
  } catch {
    return fail('Requête invalide.')
  }
  if (!name || name.length > MAX_CATEGORY_NAME) {
    return fail(`Indiquez un nom de catégorie (${MAX_CATEGORY_NAME} caractères maximum).`)
  }

  const result = await renameCategory(params.id, name)
  if ('error' in result) return fail(result.error, result.status)
  return NextResponse.json({ category: result.category })
}

// Supprime une catégorie ; ses meubles sont conservés, sans catégorie
export async function DELETE(_req: Request, { params }: Ctx) {
  if (!isAdmin()) return fail('Session expirée. Reconnectez-vous.', 401)
  const { removed, detached } = await deleteCategory(params.id)
  if (!removed) return fail('Catégorie introuvable.', 404)
  return NextResponse.json({ ok: true, detached })
}
