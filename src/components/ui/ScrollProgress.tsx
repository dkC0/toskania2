import React from 'react'
import { motion, useScroll } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[100] origin-left bg-acc"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
