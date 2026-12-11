'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart'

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
        'sticky top-0 z-50 bg-sand transition-shadow duration-200',
        scrolled ? 'shadow-sm' : '',
      ].join(' ')}
    >
      <nav className="max-w-content mx-auto px-gutter flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-display text-lg font-bold text-walnut group-hover:text-teak transition-colors">
            Atelier Bois
          </span>
          <span className="font-sans text-2xs text-iron tracking-widest">
            Menuiserie artisanale
          </span>
        </Link>

        {/* Liens de navigation */}
        <ul className="hidden md:flex items-center gap-8 font-sans text-sm text-iron">
          <li>
            <Link
              href="/"
              className="hover:text-walnut transition-colors"
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              className="hover:text-walnut transition-colors"
            >
              Catalogue
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="hover:text-walnut transition-colors"
            >
              Notre atelier
            </Link>
          </li>
        </ul>

        {/* Panier */}
        <Link
          href="/cart"
          className="relative text-iron hover:text-walnut transition-colors"
          aria-label={`Panier — ${itemCount} article${itemCount !== 1 ? 's' : ''}`}
        >
          <ShoppingBag size={22} strokeWidth={1.5} />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-teak text-ash text-2xs font-sans font-medium w-4 h-4 flex items-center justify-center rounded-full">
              {itemCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}
