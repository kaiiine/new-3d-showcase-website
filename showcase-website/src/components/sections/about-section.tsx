"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"
import { Users } from "lucide-react"

interface StatProps {
  value: number
  label: string
  suffix?: string
  decimals?: number
  duration?: number
}

function AnimatedCounter({ value, label, suffix = "", decimals = 0, duration = 2 }: StatProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 130,
  })
  const [displayValue, setDisplayValue] = useState("0")

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, motionValue, value])

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(latest.toFixed(decimals))
    })
    return unsubscribe
  }, [springValue, decimals])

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
        {/* Animated gradient background on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Floating particles effect */}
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

        <div className="relative z-10">
          <div className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-br from-primary via-accent to-secondary bg-clip-text text-transparent mb-3 md:mb-4">
            {displayValue}
            {suffix}
          </div>
          <div className="text-base md:text-lg lg:text-xl text-muted-foreground font-medium">{label}</div>
        </div>

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-full" />
      </div>
    </motion.div>
  )
}

export default function AboutSection() {
  return (
    <section id="about-us" data-snap className="relative min-h-screen py-16 md:py-20 lg:py-24 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Animated grid background - more visible */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC15_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Floating gradient orbs */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4F83CC]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#E91E63]/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-4 md:mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 md:px-6 py-1.5 md:py-2 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20 text-xs md:text-sm font-semibold text-primary backdrop-blur-sm">
              <Users className="w-4 h-4 text-primary animate-pulse" />
              À propos de nous
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 md:mb-8 bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent px-4">
            Faisons connaissance
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-4xl mx-auto px-4"
          >
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed mb-4 md:mb-6">
              Nous sommes <span className="font-bold text-primary">EPF Projets</span>, la Junior-Entreprise de l'EPF
              École d'Ingénieur.e.s à Cachan.
            </p>
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground/80 leading-relaxed">
              Depuis <span className="font-semibold text-foreground">2006</span>, nous réalisons des missions dans
              divers domaines. Le conseil d'administration, composé d'élèves en master, œuvre avec les membres pour
              votre satisfaction.
            </p>
          </motion.div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto mb-12 md:mb-16 lg:mb-20">
          <AnimatedCounter value={9.7} label="Note moyenne attribuée par nos clients" suffix="/10" decimals={1} />
          <AnimatedCounter value={300} label="Projets réalisés avec succès" suffix="+" />
          <AnimatedCounter value={1000} label="Intervenants potentiels qualifiés" suffix="+" />
        </div>

        {/* Additional stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/10 hover:border-primary/30 transition-all duration-300 group">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
              18+
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Années d'expérience</div>
          </div>

          <div className="text-center p-4 md:p-6 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent border border-accent/10 hover:border-accent/30 transition-all duration-300 group">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform duration-300">
              50+
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Membres actifs</div>
          </div>

          <div className="text-center p-4 md:p-6 rounded-2xl bg-gradient-to-br from-secondary/5 to-transparent border border-secondary/10 hover:border-secondary/30 transition-all duration-300 group">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#4CAF50] mb-2 group-hover:scale-110 transition-transform duration-300">
              15+
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Domaines d'expertise</div>
          </div>

          <div className="text-center p-4 md:p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/10 hover:border-primary/30 transition-all duration-300 group">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
              98%
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Taux de satisfaction</div>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          className="absolute top-20 right-10 w-2 h-2 bg-accent rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-3 h-3 bg-secondary rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>
    </section>
  )
}
