import clsx from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-block px-2 py-0.5 text-2xs font-sans font-medium',
        'bg-line text-slate rounded',
        className
      )}
    >
      {children}
    </span>
  )
}
