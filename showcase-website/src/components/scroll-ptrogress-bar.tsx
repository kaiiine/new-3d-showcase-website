"use client"

import { motion, useScroll, useSpring } from "framer-motion"
import { RefObject } from "react"

interface ScrollProgressBarProps {
  containerRef?: RefObject<HTMLDivElement | null>
}

export function ScrollProgressBar({ containerRef }: ScrollProgressBarProps) {
  const { scrollYProgress } = useScroll({
    container: containerRef,
  })
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E91E63] via-[#4F83CC] to-[#F6C90E] origin-left z-50"
      style={{ scaleX }}
    />
  )
}