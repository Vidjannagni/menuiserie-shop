// Fonctions pures sur les contacts : utilisables côté serveur et dans le navigateur.
import { formatPrice } from './format'

// Garde le « + » initial et les chiffres : « +229 01 90 10 19 02 » → « +2290190101902 »
export function normalizePhone(input: string): string {
  const trimmed = input.trim()
  const digits = trimmed.replace(/\D/g, '')
  if (!digits) return ''
  return (trimmed.startsWith('+') || trimmed.startsWith('00') ? '+' : '') +
    (trimmed.startsWith('00') ? digits.slice(2) : digits)
}

// Un numéro international complet : « + » puis 8 à 15 chiffres
export function isInternationalPhone(value: string): boolean {
  return /^\+\d{8,15}$/.test(value)
}

// « +2290190101902 » → « +229 01 90 10 19 02 »
export function formatPhone(value: string): string {
  const m = /^\+229(\d{10})$/.exec(value)
  if (m) return `+229 ${m[1].replace(/(\d{2})(?=\d)/g, '$1 ').trim()}`
  return value
}

export function whatsappUrl(whatsapp: string, message: string): string {
  return `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

export interface OrderLine {
  name: string
  price: number
  quantity: number
  url: string
}

export function buildOrderMessage(lines: OrderLine[], total: number): string {
  const rows = lines.map(
    (l) => `• ${l.quantity} × ${l.name} — ${formatPrice(l.price * l.quantity)}\n  ${l.url}`
  )
  return [
    'Bonjour, je souhaite commander :',
    '',
    ...rows,
    '',
    `Total : ${formatPrice(total)}`,
    '',
    'Pouvez-vous me confirmer la disponibilité, le délai et la livraison ? Merci.',
  ].join('\n')
}
