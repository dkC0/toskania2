import React, { useRef, useEffect, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { EyebrowLabel } from '@/components/ui/EyebrowLabel'
import { TESTIMONIALS } from '@/data/content'
import { fadeUp, stagger } from '@/lib/motion'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} na 5 gwiazdek`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#B85C30" aria-hidden="true">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  )
}

function WordByWordReveal({ text, inView }: { text: string; inView: boolean }) {
  const words = text.split(' ')
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <motion.p
        className="font-display italic text-[1.375rem] sm:text-[1.625rem] text-txt leading-[1.4] mb-8"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        &ldquo;{text}&rdquo;
      </motion.p>
    )
  }

  return (
    <p className="font-display italic text-[1.375rem] sm:text-[1.625rem] text-txt leading-[1.4] mb-8">
      &ldquo;
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.3em]"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: i * 0.028, duration: 0.35, ease: 'easeOut' }}
        >
          {word}
        </motion.span>
      ))}
      &rdquo;
    </p>
  )
}

function CountUp({ target, inView }: { target: number; inView: boolean }) {
  const [current, setCurrent] = React.useState(0)
  const started = React.useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const duration = 1400
    const start = performance.now()

    function easeOutExpo(t: number) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
    }

    function tick(now: number) {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      const value = easeOutExpo(t) * target
      setCurrent(parseFloat(value.toFixed(1)))
      if (t < 1) requestAnimationFrame(tick)
      else setCurrent(target)
    }

    requestAnimationFrame(tick)
  }, [inView, target])

  return <span>{current.toFixed(1)}</span>
}

export function Testimonials() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: featuredRef, inView: featuredInView } = useInView()
  const { ref: ratingRef, inView: ratingInView } = useInView()

  const stripRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const pausedRef = useRef(false)
  const lastTimeRef = useRef<number | null>(null)
  const prefersReduced = useReducedMotion()
  const SCROLL_SPEED = 32 // px/sec, constant regardless of frame rate

  const tick = useCallback((time: number) => {
    const el = stripRef.current
    if (el) {
      const delta = lastTimeRef.current !== null ? (time - lastTimeRef.current) / 1000 : 0
      lastTimeRef.current = time
      if (!pausedRef.current) {
        el.scrollLeft += SCROLL_SPEED * delta
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft -= el.scrollWidth / 2
        }
      }
    } else {
      lastTimeRef.current = time
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    if (prefersReduced) return
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [tick, prefersReduced])

  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <SectionWrapper id="opinie" className="bg-bg overflow-hidden">
      {/* Header */}
      <div ref={headerRef as React.RefObject<HTMLDivElement>} className="max-w-[1400px] mx-auto mb-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <motion.div variants={fadeUp} className="mb-3">
              <EyebrowLabel withBorder>04 — Opinie gości</EyebrowLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-display text-txt tracking-[-0.01em]">
              Co mówią nasi <em className="italic">goście</em>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="font-body text-small text-mut max-w-xs md:text-right">
            Setki zadowolonych gości wracają do nas po więcej.
          </motion.p>
        </motion.div>
      </div>

      {/* Rating */}
      <div
        ref={ratingRef as React.RefObject<HTMLDivElement>}
        className="text-center mb-14 max-w-[1400px] mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ratingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-[3.5rem] leading-none text-acc mb-3">
            <CountUp target={4.8} inView={ratingInView} />
          </p>
          <div className="flex justify-center mb-2">
            <Stars count={5} />
          </div>
          <p className="font-body text-small text-mut">Na podstawie ponad 200 zweryfikowanych opinii</p>
        </motion.div>
      </div>

      {/* Featured quote */}
      <div
        ref={featuredRef as React.RefObject<HTMLDivElement>}
        className="relative bg-surf rounded-card p-8 sm:p-12 mb-10 max-w-[1400px] mx-auto overflow-hidden"
      >
        <span
          className="absolute -top-4 -left-2 font-display text-[160px] leading-none text-acc/[0.18] select-none pointer-events-none"
          aria-hidden="true"
        >
          &#8220;
        </span>
        <div className="relative z-10 max-w-[720px]">
          <WordByWordReveal text={TESTIMONIALS[0].quote} inView={featuredInView} />
          <div className="flex items-center gap-4">
            <div>
              <p className="font-body font-500 text-txt text-small">{TESTIMONIALS[0].name}</p>
              <p className="font-body text-small text-mut">{TESTIMONIALS[0].context}</p>
            </div>
            <div className="ml-auto">
              <Stars count={TESTIMONIALS[0].rating} />
            </div>
          </div>
        </div>
      </div>

      {/* Auto-scroll strip — full bleed */}
      <div
        ref={stripRef}
        className="flex gap-4 overflow-x-auto pb-2 max-w-[1400px] mx-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}
        onMouseEnter={() => { pausedRef.current = true }}
        onMouseLeave={() => { pausedRef.current = false; lastTimeRef.current = null }}
      >
        {doubled.map((t, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[300px] bg-surf border border-brd rounded-card p-6"
          >
            <Stars count={t.rating} />
            <p className="font-body text-small text-txt mt-3 mb-4 line-clamp-3">&ldquo;{t.quote}&rdquo;</p>
            <div>
              <p className="font-body font-500 text-small text-txt">{t.name}</p>
              <p className="font-body text-micro text-mut">{t.context}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
