import React from 'react'
import { cn } from '@/lib/utils'

interface EyebrowLabelProps {
  children: React.ReactNode
  className?: string
  withBorder?: boolean
}

export function EyebrowLabel({ children, className, withBorder }: EyebrowLabelProps) {
  return (
    <span
      className={cn(
        'text-micro uppercase tracking-[0.14em] text-acc font-body font-500',
        withBorder && 'pl-3 border-l border-acc',
        className
      )}
    >
      {children}
    </span>
  )
}
