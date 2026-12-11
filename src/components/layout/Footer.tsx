import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white/85 font-sans">
      <div className="max-w-content mx-auto px-gutter py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Logo + tagline */}
        <div>
          <span className="font-display text-xl font-bold text-white block mb-2">
            Atelier Bois
          </span>
          <p className="text-sm leading-body text-white/75">
            Meubles de menuiserie artisanale, fabriqués à la main au Maroc depuis 2012.
            Chaque pièce porte la signature de son créateur.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-xs font-medium text-white/70 mb-4 tracking-widest">Navigation</p>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'Accueil', href: '/' },
              { label: 'Catalogue', href: '/products' },
              { label: 'Notre atelier', href: '/about' },
              { label: 'Panier', href: '/cart' },
            ].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-medium text-white/70 mb-4 tracking-widest">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="mailto:contact@atelierbois.ma"
                className="hover:text-white transition-colors"
              >
                contact@atelierbois.ma
              </a>
            </li>
            <li>
              <a href="tel:+212600000000" className="hover:text-white transition-colors">
                +212 6 00 00 00 00
              </a>
            </li>
            <li className="text-white/70 text-xs mt-4">
              Atelier — Casablanca, Maroc
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/15">
        <div className="max-w-content mx-auto px-gutter py-5 text-xs text-white/70">
          © {year} Atelier Bois. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
