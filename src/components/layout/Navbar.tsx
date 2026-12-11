'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import Logo from './Logo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const items = useCartStore((s) => s.items)
  const itemCount = items.reduce((n, i) => n + i.quantity, 0)

  // Relit le panier sauvegardé dans le navigateur (une seule fois)
  useEffect(() => {
    useCartStore.persist.rehydrate()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={[
        'sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-line transition-shadow duration-200',
        scrolled ? 'shadow-sm' : '',
      ].join(' ')}
    >
      <nav className="max-w-content mx-auto px-gutter flex items-center justify-between h-16">
        <Link href="/" aria-label="Atelier Bois, accueil">
          <Logo />
        </Link>

        <ul className="hidden md:flex items-center gap-8 font-sans text-sm text-slate">
          <li>
            <Link href="/" className="hover:text-navy transition-colors">
              Accueil
            </Link>
          </li>
          <li>
            <Link href="/products" className="hover:text-navy transition-colors">
              Catalogue
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-navy transition-colors">
              Notre atelier
            </Link>
          </li>
        </ul>

        <Link
          href="/cart"
          className="relative text-slate hover:text-navy transition-colors"
          aria-label={`Panier — ${itemCount} article${itemCount !== 1 ? 's' : ''}`}
        >
          <ShoppingBag size={22} strokeWidth={1.5} />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-navy text-white text-2xs font-sans font-medium w-4 h-4 flex items-center justify-center rounded-full">
              {itemCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}
