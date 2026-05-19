import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { EyebrowLabel } from '@/components/ui/EyebrowLabel'
import { LazyImage } from '@/components/ui/LazyImage'
import { AnimatedHeading } from '@/components/ui/AnimatedHeading'
import { ABOUT } from '@/data/content'
import { fadeUp, fadeIn, slideLeft, stagger } from '@/lib/motion'
import { useInView } from '@/hooks/useInView'

export function About() {
  const { ref, inView } = useInView()
  const prefersReduced = useReducedMotion()

  return (
    <SectionWrapper id="o-nas" className="bg-bg overflow-hidden">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
      >
        {/* Left — image with floating stat */}
        <motion.div
          className="relative"
          variants={prefersReduced ? fadeIn : slideLeft}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <LazyImage
            src={ABOUT.image}
            alt="Wnętrze restauracji Toskania"
            aspectRatio="4/5"
            wrapperClassName="rounded-card overflow-hidden"
          />

          {/* Floating ambient stat card */}
          <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-surf border border-brd rounded-card px-6 py-5 shadow-sm">
            <p className="font-display text-[2.5rem] leading-none text-acc mb-1">10+</p>
            <p className="font-body text-small text-mut">lat włoskiej tradycji</p>
          </div>

          {/* Pizza oven accent */}
          <div className="absolute top-6 -left-4 lg:-left-6 bg-acc rounded-card px-5 py-4">
            <p className="font-body text-micro uppercase tracking-[0.12em] text-bg/80 mb-1">Piec opalany</p>
            <p className="font-display text-[1.1rem] text-bg">Drewnem</p>
          </div>
        </motion.div>

        {/* Right — copy */}
        <div>
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="mb-5"
          >
            <EyebrowLabel withBorder>{ABOUT.eyebrow}</EyebrowLabel>
          </motion.div>

          <AnimatedHeading
            lines={['Włoska dusza,', 'polska gościnność']}
            italicWord="dusza,"
            className="text-display text-txt mb-8"
            inView={inView}
            delay={0.1}
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-5"
          >
            {ABOUT.body.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className="font-body text-body text-mut leading-relaxed"
              >
                {para}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.4 }}
            className="mt-10 pt-8 border-t border-brd"
          >
            <p className="font-display italic text-[1.1rem] text-mut mb-1">— {ABOUT.signature}</p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-3 gap-6 mt-10"
          >
            {ABOUT.stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center lg:text-left">
                <p className="font-display text-[2rem] leading-none text-acc mb-1">{stat.value}</p>
                <p className="font-body text-micro text-mut uppercase tracking-[0.08em]">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
