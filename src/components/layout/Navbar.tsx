'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import Logo from './Logo'

const links = [
  { label: 'Accueil', href: '/' },
  { label: 'Catalogue', href: '/products' },
  { label: 'Notre atelier', href: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const items = useCartStore((s) => s.items)
  const itemCount = items.reduce((n, i) => n + i.quantity, 0)

  // Relit le panier sauvegardé dans le navigateur (une seule fois)
  useEffect(() => {
    useCartStore.persist.rehydrate()
  }, [])

  // Referme le menu après un changement de page, ou avec la touche Échap
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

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
          {links.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="hover:text-navy transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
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
          <button
            type="button"
            className="md:hidden -mr-2 p-2 text-slate hover:text-navy transition-colors"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-line bg-paper">
          <ul className="max-w-content mx-auto px-gutter py-2 font-sans">
            {links.map(({ label, href }) => (
              <li key={href} className="border-b border-line last:border-b-0">
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={[
                    'block py-4 text-base',
                    pathname === href ? 'font-medium text-navy' : 'text-slate',
                  ].join(' ')}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
