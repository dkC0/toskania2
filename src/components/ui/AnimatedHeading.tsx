import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { clipUp, reducedMotionFadeIn } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface AnimatedHeadingProps {
  lines: string[]
  italicWord?: string
  className?: string
  as?: 'h1' | 'h2' | 'h3'
  inView?: boolean
  delay?: number
}

export function AnimatedHeading({
  lines,
  italicWord,
  className,
  as: Tag = 'h2',
  inView = true,
  delay = 0,
}: AnimatedHeadingProps) {
  const prefersReduced = useReducedMotion()
  const variant = prefersReduced ? reducedMotionFadeIn : clipUp

  return (
    <Tag className={cn('font-display', className)}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            variants={variant}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: delay + i * 0.15 }}
          >
            {italicWord && line.includes(italicWord)
              ? line.split(italicWord).map((part, j, arr) => (
                  <React.Fragment key={j}>
                    {part}
                    {j < arr.length - 1 && <em className="italic">{italicWord}</em>}
                  </React.Fragment>
                ))
              : line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
