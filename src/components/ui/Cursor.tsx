import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const DOT_SPRING = { stiffness: 800, damping: 45, mass: 0.4 }
const RING_SPRING = { stiffness: 180, damping: 24, mass: 0.7 }
const EASE = [0.22, 1, 0.36, 1] as const

export function Cursor() {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [label, setLabel] = useState('')

  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)

  const dotX = useSpring(mouseX, DOT_SPRING)
  const dotY = useSpring(mouseY, DOT_SPRING)
  const ringX = useSpring(mouseX, RING_SPRING)
  const ringY = useSpring(mouseY, RING_SPRING)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)
    }
    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('a, button, [role="button"], [data-cursor]')
      if (el) {
        setHovered(true)
        setLabel(el.getAttribute('data-cursor') || '')
      } else {
        setHovered(false)
        setLabel('')
      }
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [mouseX, mouseY])

  return (
    <div className="pointer-events-none fixed inset-0 z-[200] hidden lg:block" aria-hidden="true">
      {/* Dot — snappy, hides on interactable hover */}
      <motion.div
        className="absolute top-0 left-0 rounded-full bg-acc will-change-transform"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%', width: 6, height: 6 }}
        animate={{ opacity: visible && !hovered ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
      {/* Ring — lags, expands on hover */}
      <motion.div
        className="absolute top-0 left-0 rounded-full border will-change-transform flex items-center justify-center overflow-hidden"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: label ? 58 : hovered ? 44 : 30,
          height: label ? 58 : hovered ? 44 : 30,
          opacity: visible ? 1 : 0,
          borderColor: hovered ? 'rgba(184,92,48,0.85)' : 'rgba(184,92,48,0.4)',
          backgroundColor: hovered ? 'rgba(184,92,48,0.08)' : 'rgba(184,92,48,0)',
        }}
        transition={{ duration: 0.22, ease: EASE }}
      >
        {label && (
          <motion.span
            className="text-acc font-body font-500 text-center leading-tight px-1.5"
            style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.12 }}
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  )
}
