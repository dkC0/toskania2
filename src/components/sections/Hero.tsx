import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { EyebrowLabel } from '@/components/ui/EyebrowLabel'
import { HERO } from '@/data/content'
import { fadeIn, fadeUp } from '@/lib/motion'
import { useMousePosition } from '@/hooks/useMousePosition'

const STRIP_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80', alt: 'Pizza z pieca' },
  { src: 'https://images.unsplash.com/photo-1551183053-bf91798d765c?auto=format&fit=crop&w=600&q=80', alt: 'Antipasti' },
  { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80', alt: 'Wnętrze restauracji' },
  { src: 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=600&q=80', alt: 'Makaron' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80', alt: 'Danie główne' },
  { src: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=600&q=80', alt: 'Atmosfera' },
]

export function Hero() {
  const prefersReduced = useReducedMotion()
  const containerRef = useRef<HTMLElement>(null)
  const { x: mouseX, y: mouseY } = useMousePosition()
  const { scrollY } = useScroll()
  const kenBurnsScale = useTransform(scrollY, [0, 600], [1.0, 1.04])

  const stripX = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1440], [-18, 18])
  const stripXReduced = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1440], [-6, 6])

  const parallaxValue = prefersReduced ? stripXReduced : stripX

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] min-h-[600px] flex flex-col overflow-hidden bg-txt"
      aria-label="Powitanie"
    >
      {/* Background image */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={prefersReduced ? {} : { scale: kenBurnsScale }}
      >
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=85"
          alt="Wnętrze restauracji Toskania"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="sync"
        />
      </motion.div>

      {/* Layered overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(28,20,16,0.82) 0%, rgba(28,20,16,0.55) 50%, rgba(28,20,16,0.35) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(0deg, rgba(28,20,16,0.6) 0%, transparent 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center flex-1 px-prose max-w-[1400px] mx-auto w-full">
        <div className="max-w-[680px]">
          {/* Eyebrow */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0 }}
            className="mb-6"
          >
            <EyebrowLabel className="text-bg/80">{HERO.eyebrow}</EyebrowLabel>
          </motion.div>

          {/* Headline */}
          <h1 className="font-display text-hero text-bg tracking-[-0.02em] mb-6 leading-[1.02]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ delay: 0.12, duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              >
                {HERO.headline[0]}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block italic"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ delay: 0.26, duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              >
                {HERO.headline[1]}
              </motion.span>
            </span>
          </h1>

          {/* Subhead */}
          <motion.p
            className="font-body text-body text-bg/75 mb-10 max-w-[520px] leading-relaxed"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.43 }}
            dangerouslySetInnerHTML={{ __html: HERO.subhead }}
          />

          {/* CTA Row */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
          >
            <Button variant="primary" size="lg" href="#kontakt">
              {HERO.ctaPrimary}
            </Button>
            <Button variant="ghost" size="lg" href="#menu" className="border-bg/60 text-bg hover:border-bg">
              {HERO.ctaSecondary}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Image strip — parallax on mousemove */}
      <motion.div
        className="relative z-10 flex gap-3 px-prose overflow-hidden pb-10 pt-2"
        style={prefersReduced ? {} : { x: parallaxValue }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
      >
        {STRIP_IMAGES.map((img, i) => (
          <motion.div
            key={i}
            className="flex-shrink-0 w-[140px] h-[90px] sm:w-[160px] sm:h-[100px] rounded-card overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="Zobacz"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.4 }}
        aria-hidden="true"
      >
        <span className="font-body text-micro uppercase tracking-[0.2em] text-bg/50">scroll</span>
        <div className="relative w-px h-11 overflow-hidden bg-bg/20">
          <div className="absolute inset-x-0 bg-bg/60 h-full animate-scroll-line" />
        </div>
      </motion.div>
    </section>
  )
}
