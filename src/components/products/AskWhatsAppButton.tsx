'use client'

import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '@/lib/contact'
import { formatPrice } from '@/lib/format'

interface Props {
  whatsapp: string
  name: string
  price: number
}

// Pose une question sur un seul meuble, sans passer par le panier
export default function AskWhatsAppButton({ whatsapp, name, price }: Props) {
  const [pageUrl, setPageUrl] = useState('')
  useEffect(() => setPageUrl(window.location.href), [])

  const message = [
    `Bonjour, je suis intéressé(e) par « ${name} » (${formatPrice(price)}).`,
    pageUrl,
    'Est-il disponible ? Quel est le délai de fabrication ?',
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <a
      href={whatsappUrl(whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center gap-2 rounded border border-navy bg-transparent px-8 py-4 font-sans text-base font-medium text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean sm:w-auto"
    >
      <MessageCircle size={18} aria-hidden="true" />
      Demander sur WhatsApp
    </a>
  )
}
