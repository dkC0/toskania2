import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { NAV_LINKS } from '@/data/content'
import { cn } from '@/lib/utils'
import { clipUp, stagger, reducedMotionFadeIn } from '@/lib/motion'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const prefersReduced = useReducedMotion()
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const linkVariant = prefersReduced ? reducedMotionFadeIn : clipUp

  return (
    <>
      <div ref={sentinelRef} className="absolute top-20 left-0 w-px h-px pointer-events-none" aria-hidden="true" />

      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 lg:h-16 px-prose transition-[background,border-color] duration-[350ms] ease-[cubic-bezier(0.25,1,0.5,1)]',
          scrolled
            ? 'bg-bg/[0.94] backdrop-blur-[18px] saturate-[160%] border-b border-brd/50'
            : 'bg-transparent border-b border-transparent'
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <a
          href="#"
          className="font-display text-[17px] text-txt tracking-[-0.01em] hover:text-acc transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-sm"
          onClick={() => setMenuOpen(false)}
        >
          Toskania
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Główna nawigacja">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-body text-[12.5px] tracking-[0.06em] text-txt/85 hover:text-txt transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-sm group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-full h-px bg-acc origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[180ms] ease-out" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button variant="primary" size="sm" href="#kontakt">
            Zarezerwuj
          </Button>
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden font-body text-[12px] tracking-[0.1em] uppercase text-txt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-sm px-2 py-1 min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
        >
          {menuOpen ? 'Zamknij' : 'Menu'}
        </button>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-bg/[0.97] backdrop-blur-[8px] flex flex-col px-prose pt-24 pb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <motion.nav
              className="flex flex-col gap-2"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              {NAV_LINKS.map((link, i) => (
                <div key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    variants={linkVariant}
                    custom={i}
                    className="block font-display text-[2rem] text-txt hover:text-acc transition-colors duration-150 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-sm"
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    {link.label}
                  </motion.a>
                </div>
              ))}
            </motion.nav>

            <div className="mt-auto space-y-6">
              <div className="w-full h-px bg-brd" />
              <div className="space-y-2">
                <p className="font-body text-small text-mut">ul. Stanisława Staszica 17A, 38-200 Jasło</p>
                <a href="tel:+48123456789" className="font-body text-small text-txt hover:text-acc transition-colors duration-150">
                  +48 123 456 789
                </a>
              </div>
              <div className="flex gap-6">
                <a href="#" aria-label="Facebook" className="text-mut hover:text-acc transition-colors duration-150 min-w-[44px] min-h-[44px] flex items-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram" className="text-mut hover:text-acc transition-colors duration-150 min-w-[44px] min-h-[44px] flex items-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
