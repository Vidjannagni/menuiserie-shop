import clsx from 'clsx'

// Symbole : une feuille dont les nervures sont le fil du bois, dans un médaillon vert forêt.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-leaf" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#4CAF50" />
          <stop offset="1" stopColor="#A8DE82" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="#0F3D1E" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#8CCB5E" strokeWidth="1" opacity=".55" />
      <path d="M25 76 C16 44 40 18 76 22 C82 56 58 84 25 76 Z" fill="url(#logo-leaf)" />
      <g fill="none" stroke="#0F3D1E" strokeLinecap="round">
        <path d="M27 74 C42 60 58 42 72 27" strokeWidth="2.4" />
        <path d="M26 64 C36 52 48 38 62 27" strokeWidth="1.3" />
        <path d="M24 56 C32 44 42 32 54 25" strokeWidth="1.1" opacity=".8" />
        <path d="M37 78 C50 68 63 52 74 38" strokeWidth="1.3" />
        <path d="M48 79 C58 72 68 62 76 50" strokeWidth="1.1" opacity=".8" />
      </g>
    </svg>
  )
}

interface LogoProps {
  size?: 'md' | 'xl'
  // « onDark » : texte blanc, pour le pied de page vert forêt
  tone?: 'default' | 'onDark'
}

export default function Logo({ size = 'md', tone = 'default' }: LogoProps) {
  const big = size === 'xl'
  const dark = tone === 'onDark'

  return (
    <span
      className={clsx(
        'inline-flex items-center font-display whitespace-nowrap',
        big ? 'gap-[0.22em] text-[clamp(44px,8.6vw,112px)]' : 'gap-2.5 text-[26px]'
      )}
    >
      <LogoMark className={clsx('shrink-0', big ? 'w-[0.95em] h-[0.95em]' : 'w-9 h-9')} />
      <span className={clsx('leading-none', dark ? 'text-white' : 'text-navy')}>
        <span className="italic font-normal tracking-tight">Atelier</span>{' '}
        <span className={clsx('font-bold tracking-[0.02em]', dark ? 'text-[#A8DE82]' : 'text-ocean')}>
          Bois
        </span>
      </span>
    </span>
  )
}
