"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function Preloader() {
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const letters = ["E", "P", "F", " ", "P", "r", "o", "j", "e", "t", "s"]

  const DURATION = 1000 
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    const shown = sessionStorage.getItem("preloader-shown")
    if (shown) return

    sessionStorage.setItem("preloader-shown", "true")
    setIsLoading(true)
    setProgress(0)

    const start = performance.now()
    let lastUpdate = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / DURATION) * 100))

      if (now - lastUpdate > 50) {
        setProgress(pct)
        lastUpdate = now
      }

      if (elapsed < DURATION) {
        rafId.current = requestAnimationFrame(tick)
      } else {
        setProgress(100)
        setIsLoading(false)
      }
    }

    rafId.current = requestAnimationFrame(tick)

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "black" }}
        >

          <motion.div
            className="absolute inset-0 opacity-15"
            animate={{
              background: [
                "radial-gradient(circle at 20% 50%, #E91E63 0%, transparent 50%)",
                "radial-gradient(circle at 80% 50%, #3a7bc8 0%, transparent 50%)",
                "radial-gradient(circle at 50% 80%, #4F83CC 0%, transparent 50%)",
                "radial-gradient(circle at 20% 50%, #E91E63 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          />

          <div className="relative z-10 flex flex-col items-center gap-8">
            <div className="flex gap-1" style={{ perspective: "1000px" }}>
              {letters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, rotateX: -90, z: -100 }}
                  animate={{ opacity: 1, rotateX: 0, z: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                  className="text-5xl md:text-7xl font-bold text-white/90"
                  style={{ transformOrigin: "center bottom", transformStyle: "preserve-3d" }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#E91E63] via-[#3a7bc8] to-[#E91E63]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: DURATION / 1000, ease: "linear" }}
                style={{ willChange: "width" }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="text-white/70 text-sm tracking-wider"
            >
              {progress}%
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
