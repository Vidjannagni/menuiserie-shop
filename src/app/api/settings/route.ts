import { NextResponse } from 'next/server'
import { getSettings } from '@/lib/settings'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Coordonnées publiques de l'atelier (déjà visibles dans le pied de page)
export async function GET() {
  return NextResponse.json(await getSettings())
}
