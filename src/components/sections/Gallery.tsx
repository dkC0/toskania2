import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { EyebrowLabel } from '@/components/ui/EyebrowLabel'
import { LazyImage } from '@/components/ui/LazyImage'
import { GALLERY_IMAGES } from '@/data/content'
import { fadeUp, scaleIn, stagger } from '@/lib/motion'
import { useInView } from '@/hooks/useInView'

export function Gallery() {
  const { ref, inView } = useInView()
  const prefersReduced = useReducedMotion()

  return (
    <SectionWrapper id="galeria" className="bg-surf" fullBleed>
      <div className="px-prose max-w-[1400px] mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <motion.div
            variants={prefersReduced ? undefined : stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div variants={fadeUp} className="mb-3">
              <EyebrowLabel withBorder>03 — Galeria</EyebrowLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-display text-txt tracking-[-0.01em]">
              Atmosfera, która <em className="italic">zaprasza</em>
            </motion.h2>
          </motion.div>
        </div>
      </div>

      {/* Asymmetric editorial grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 grid-rows-2 gap-2 px-prose max-w-[1400px] mx-auto"
        variants={prefersReduced ? undefined : stagger}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Large feature — spans 2 cols and 2 rows */}
        <motion.div
          variants={prefersReduced ? fadeUp : scaleIn}
          className="col-span-2 row-span-2 rounded-card overflow-hidden group"
          data-cursor="Zobacz"
        >
          <LazyImage
            src={GALLERY_IMAGES[0].src}
            alt={GALLERY_IMAGES[0].alt}
            aspectRatio="1/1"
            wrapperClassName="h-full"
            className="group-hover:scale-[1.04] transition-transform duration-700"
          />
        </motion.div>

        {/* 4 smaller cells */}
        {GALLERY_IMAGES.slice(1, 5).map((img, i) => (
          <motion.div
            key={img.id}
            variants={prefersReduced ? fadeUp : scaleIn}
            className="col-span-1 rounded-card overflow-hidden group"
            data-cursor="Zobacz"
          >
            <LazyImage
              src={img.src}
              alt={img.alt}
              aspectRatio="4/3"
              className="group-hover:scale-[1.05] transition-transform duration-500"
            />
          </motion.div>
        ))}

        {/* Wide bottom right */}
        <motion.div
          variants={prefersReduced ? fadeUp : scaleIn}
          className="col-span-2 rounded-card overflow-hidden group"
          data-cursor="Zobacz"
        >
          <LazyImage
            src={GALLERY_IMAGES[5].src}
            alt={GALLERY_IMAGES[5].alt}
            aspectRatio="16/9"
            className="group-hover:scale-[1.04] transition-transform duration-700"
          />
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}
