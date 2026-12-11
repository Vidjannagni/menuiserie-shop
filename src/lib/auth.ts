// Authentification de l'administrateur par mot de passe unique (variable ADMIN_PASSWORD).
// Une session est un cookie signé (HMAC) qui expire au bout de 7 jours.
import { createHash, createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'

export const ADMIN_COOKIE = 'atelier_admin'
export const SESSION_SECONDS = 7 * 24 * 3600

export function adminEnabled(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD)
}

function sha(value: string): Buffer {
  return createHash('sha256').update(value).digest()
}

function sign(value: string): string {
  const key = process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || ''
  return createHmac('sha256', key).update(value).digest('hex')
}

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) return false
  // Comparaison à temps constant sur des empreintes de même longueur
  return timingSafeEqual(sha(input), sha(expected))
}

export function createSessionToken(): string {
  const expires = String(Date.now() + SESSION_SECONDS * 1000)
  return `${expires}.${sign(expires)}`
}

function verifyToken(token: string): boolean {
  const [expires, signature] = token.split('.')
  if (!expires || !signature || !adminEnabled()) return false
  const expected = sign(expires)
  if (signature.length !== expected.length) return false
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false
  return Number(expires) > Date.now()
}

export function isAdmin(): boolean {
  const token = cookies().get(ADMIN_COOKIE)?.value
  return token ? verifyToken(token) : false
}

// Limite les essais de mot de passe : 5 échecs par adresse sur 15 minutes
const failures = new Map<string, number[]>()
const WINDOW_MS = 15 * 60 * 1000
const MAX_FAILURES = 5

export function isLockedOut(ip: string): boolean {
  const recent = (failures.get(ip) ?? []).filter((t) => Date.now() - t < WINDOW_MS)
  failures.set(ip, recent)
  return recent.length >= MAX_FAILURES
}

export function recordFailure(ip: string): void {
  failures.set(ip, [...(failures.get(ip) ?? []), Date.now()])
}

export function clearFailures(ip: string): void {
  failures.delete(ip)
}
