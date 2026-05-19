import React, { useRef, useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  aspectRatio?: string
  priority?: boolean
  objectFit?: 'cover' | 'contain'
}

export function LazyImage({
  src,
  alt,
  className,
  wrapperClassName,
  aspectRatio = '16/9',
  priority = false,
  objectFit = 'cover',
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [shouldLoad, setShouldLoad] = useState(priority)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (priority) return
    const el = wrapperRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [priority])

  return (
    <div
      ref={wrapperRef}
      className={cn('relative overflow-hidden bg-surf', wrapperClassName)}
      style={{ aspectRatio }}
    >
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-r from-surf to-brd transition-opacity duration-300',
          loaded ? 'opacity-0' : 'opacity-100 animate-shimmer'
        )}
        aria-hidden="true"
      />
      {shouldLoad && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'low'}
          onLoad={() => setLoaded(true)}
          className={cn(
            'absolute inset-0 w-full h-full transition-opacity duration-[400ms] ease-out',
            objectFit === 'cover' ? 'object-cover' : 'object-contain',
            loaded ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      )}
    </div>
  )
}
