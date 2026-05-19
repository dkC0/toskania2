import React from 'react'
import { cn } from '@/lib/utils'

interface SectionWrapperProps {
  children: React.ReactNode
  className?: string
  fullBleed?: boolean
  id?: string
  as?: 'section' | 'div' | 'article'
}

export function SectionWrapper({
  children,
  className,
  fullBleed = false,
  id,
  as: Tag = 'section',
}: SectionWrapperProps) {
  return (
    <Tag
      id={id}
      className={cn(
        'py-section',
        !fullBleed && 'px-prose',
        className
      )}
    >
      <div className={cn(!fullBleed && 'max-w-[1400px] mx-auto')}>
        {children}
      </div>
    </Tag>
  )
}
