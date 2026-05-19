import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps {
  variant?: 'primary' | 'ghost' | 'text'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  href,
  className,
  type = 'button',
  disabled,
  loading,
}: ButtonProps) {
  const base = cn(
    'relative inline-flex items-center justify-center font-body font-medium tracking-[0.04em] rounded-btn overflow-hidden transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc focus-visible:ring-offset-2 select-none',
    disabled && 'opacity-40 cursor-not-allowed pointer-events-none'
  )

  const sizes = {
    sm: 'px-5 py-2 text-small',
    md: 'px-7 py-3 text-small',
    lg: 'px-9 py-4 text-body',
  }

  const variants = {
    primary: 'bg-acc text-bg group',
    ghost: 'bg-transparent border border-acc text-acc group',
    text: 'bg-transparent text-acc underline-offset-4 hover:underline',
  }

  const inner = (
    <>
      {(variant === 'primary' || variant === 'ghost') && (
        <span
          className={cn(
            'absolute inset-0 origin-left scale-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-x-100',
            variant === 'primary' ? 'bg-[#A04E27]' : 'bg-acc'
          )}
          aria-hidden="true"
        />
      )}
      <span className={cn('relative z-10 flex items-center gap-2', variant === 'ghost' && 'group-hover:text-bg transition-colors duration-[240ms]')}>
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            {children}
          </>
        ) : (
          children
        )}
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={cn(base, sizes[size], variants[variant], className)}>
        {inner}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(base, sizes[size], variants[variant], className)}
    >
      {inner}
    </button>
  )
}
