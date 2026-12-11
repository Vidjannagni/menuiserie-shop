import clsx from 'clsx'

// Pastille du logo : anneaux bleus et cernes de bois, avec des traits en croix qui dépassent du cercle
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={clsx('overflow-visible', className)} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="#079FE5" strokeWidth="4" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#55CDE9" strokeWidth="3" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#071B59" strokeWidth="2" />
      <circle cx="50" cy="50" r="21" fill="none" stroke="#071B59" strokeWidth="2" />
      <circle cx="50" cy="50" r="12" fill="none" stroke="#071B59" strokeWidth="2" />
      <circle cx="50" cy="50" r="4" fill="#071B59" />
      <line x1="-17" y1="50" x2="117" y2="50" stroke="#071B59" strokeWidth="1.5" />
      <line x1="50" y1="-17" x2="50" y2="117" stroke="#071B59" strokeWidth="1.5" />
    </svg>
  )
}

interface LogoProps {
  size?: 'md' | 'xl'
}

export default function Logo({ size = 'md' }: LogoProps) {
  const big = size === 'xl'
  const word = clsx(
    'font-script italic font-medium text-navy whitespace-nowrap',
    big ? 'text-[clamp(48px,9.3vw,125px)] leading-[1.15] tracking-[-3px] md:tracking-[-5px]' : 'text-[28px] leading-none tracking-[-1px]'
  )

  return (
    <span className="inline-flex items-center gap-1">
      <span className={word}>Atelier</span>
      <LogoMark className={clsx('shrink-0', big ? 'w-[clamp(57px,8vw,100px)] h-[clamp(57px,8vw,100px)]' : 'w-8 h-8')} />
      <span className={word}>Bois</span>
    </span>
  )
}
