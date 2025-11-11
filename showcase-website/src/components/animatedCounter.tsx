"use client"
import { useState, useEffect, useRef } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"
import { StatProps } from "@/types/counter"


export function AnimatedCounter({ value, label, suffix = "", decimals = 0}: StatProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 130,
  })
  const [displayValue, setDisplayValue] = useState("0")
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  useEffect(() => {
    if (isInView) {
      if (isMobile) {
        setDisplayValue(value.toFixed(decimals))
      } else {
        motionValue.set(value)
      }
    }
  }, [isInView, motionValue, value, isMobile, decimals])

  useEffect(() => {
    if (isMobile) return 
    
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(latest.toFixed(decimals))
    })
    return unsubscribe
  }, [springValue, decimals, isMobile])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative group"
    >
      <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 p-6 md:p-8 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {!isMobile && (
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute w-32 h-32 bg-primary/20 rounded-full blur-3xl"
              animate={{
                x: [0, 30, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute right-0 bottom-0 w-24 h-24 bg-accent/20 rounded-full blur-3xl"
              animate={{
                x: [0, -20, 0],
                y: [0, 20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </div>
        )}

        <div className="relative z-10">
          <div className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-br from-primary via-accent to-secondary bg-clip-text text-transparent mb-3 md:mb-4">
            {displayValue}
            {suffix}
          </div>
          <div className="text-base md:text-lg lg:text-xl text-muted-foreground font-medium">{label}</div>
        </div>

        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-full" />
      </div>
    </motion.div>
  )
}