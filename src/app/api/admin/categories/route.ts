import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { createCategory } from '@/lib/catalog'
import { MAX_CATEGORY_NAME } from '@/lib/limits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status })
}

// Crée une catégorie : { name }
export async function POST(req: Request) {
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

  const result = await createCategory(name)
  if ('error' in result) return fail(result.error, result.status)
  return NextResponse.json({ category: result.category }, { status: 201 })
}
