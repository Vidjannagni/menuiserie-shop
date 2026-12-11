import { ButtonHTMLAttributes, forwardRef } from 'react'
import clsx from 'clsx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          // Base
          'inline-flex items-center justify-center font-sans font-medium transition-all duration-150 cursor-pointer',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teak',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          // Radius artisanal
          'rounded',
          // Variantes
          {
            // Plein — couleur teak
            'bg-teak text-ash hover:bg-iron': variant === 'primary',
            // Contour
            'border border-walnut text-walnut bg-transparent hover:bg-walnut hover:text-ash':
              variant === 'outline',
            // Fantôme
            'text-teak hover:underline underline-offset-4': variant === 'ghost',
          },
          // Tailles
          {
            'px-4 py-2 text-xs': size === 'sm',
            'px-6 py-3 text-sm': size === 'md',
            'px-8 py-4 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
