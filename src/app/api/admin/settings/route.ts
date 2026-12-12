import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { isAdmin } from '@/lib/auth'
import { isInternationalPhone, normalizePhone } from '@/lib/contact'
import { MAX_EMAIL_LENGTH, MAX_LOCATION_LENGTH } from '@/lib/limits'
import { updateSettings } from '@/lib/settings'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status })
}

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

// Remplace les coordonnées : { whatsapp, phone, email, location }
export async function PUT(req: Request) {
  if (!isAdmin()) return fail('Session expirée. Reconnectez-vous.', 401)

  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return fail('Requête invalide.')
  }

  const whatsapp = normalizePhone(text(body.whatsapp))
  if (!isInternationalPhone(whatsapp)) {
    return fail('Le numéro WhatsApp doit être complet, avec l’indicatif du pays (ex. +229 01 90 10 19 02).')
  }

  const phone = normalizePhone(text(body.phone))
  if (phone && !isInternationalPhone(phone)) {
    return fail('Le numéro de téléphone doit être complet, avec l’indicatif du pays, ou laissé vide.')
  }

  const email = text(body.email)
  if (email && (email.length > MAX_EMAIL_LENGTH || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return fail('Cette adresse e-mail n’est pas valide.')
  }

  const location = text(body.location)
  if (location.length > MAX_LOCATION_LENGTH) {
    return fail(`Le lieu ne peut pas dépasser ${MAX_LOCATION_LENGTH} caractères.`)
  }

  const settings = await updateSettings({ whatsapp, phone, email, location })
  revalidatePath('/', 'layout')
  return NextResponse.json({ settings })
}
