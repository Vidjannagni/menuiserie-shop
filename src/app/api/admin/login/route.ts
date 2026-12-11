import { NextResponse } from 'next/server'
import {
  ADMIN_COOKIE,
  SESSION_SECONDS,
  adminEnabled,
  checkPassword,
  clearFailures,
  createSessionToken,
  isLockedOut,
  recordFailure,
} from '@/lib/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (!adminEnabled()) {
    return NextResponse.json({ error: "L'administration n'est pas configurée." }, { status: 503 })
  }
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  if (isLockedOut(ip)) {
    return NextResponse.json(
      { error: 'Trop d’essais. Réessayez dans 15 minutes.' },
      { status: 429 }
    )
  }

  let password = ''
  try {
    const body = (await req.json()) as { password?: unknown }
    password = typeof body.password === 'string' ? body.password : ''
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 })
  }

  if (!checkPassword(password)) {
    recordFailure(ip)
    return NextResponse.json({ error: 'Mot de passe incorrect.' }, { status: 401 })
  }

  clearFailures(ip)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_SECONDS,
  })
  return res
}
