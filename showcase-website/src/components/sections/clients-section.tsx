"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { useNested } from "@/hooks/useNested"
import Image from "next/image"

const clients = [
  { name: "TechNova", logo: "/edljc.png" },
  { name: "Quantum", logo: "/edljc.png" },
  { name: "GreenFlow", logo: "/edljc.png" },
  { name: "DataSphere", logo: "/edljc.png" },
  { name: "Nexus", logo: "/edljc.png" },
  { name: "Apex", logo: "/edljc.png" },
  { name: "Horizon", logo: "/edljc.png" },
  { name: "Velocity", logo: "/edljc.png" },
  { name: "Catalyst", logo: "/edljc.png" },
  { name: "Momentum", logo: "/edljc.png" },
  { name: "Pinnacle", logo: "/edljc.png" },
  { name: "Synergy", logo: "/edljc.png" },
  { name: "Frontier", logo: "/edljc.png" },
  { name: "Eclipse", logo: "/edljc.png" },
  { name: "Vertex", logo: "/edljc.png" },
  { name: "Zenith", logo: "/edljc.png" },
  { name: "Fusion", logo: "/edljc.png" },
  { name: "Stellar", logo: "/edljc.png" },
  { name: "Prime", logo: "/edljc.png" },
  { name: "Vanguard", logo: "/edljc.png" },
]

export default function ClientsSection() {
  const scrollRef = useNested()
  const isInView = useInView(scrollRef, { once: true, margin: "-100px" })

  return (
    <section
      data-snap
      id="clients"
      ref={scrollRef}
      className="relative md:h-screen pt-24 md:pt-32 pb-16 md:pb-20 overflow-hidden bg-background"
    >
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      </div>

      {/* Animated grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC06_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC06_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_50%,transparent_100%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
            Ils nous font{" "}
            <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
              confiance
            </span>
          </h2>
          
          <p className="text-base md:text-lg max-w-2xl mx-auto text-muted-foreground">
            Plus de 20 entreprises qui ont choisi notre expertise
          </p>
        </motion.div>

        {/* Circular Logo Display */}
        <div className="relative max-w-4xl mx-auto mb-12 md:mb-16 mt-8 md:-mt-14">
          <div className="relative w-full aspect-square max-w-[500px] md:max-w-[600px] mx-auto">
            {/* Centre avec stats */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#09AD42] via-[#15ACCD] to-[#CD1E72] rounded-full blur-2xl opacity-20" />
                
                <div className="relative bg-card/90 backdrop-blur-xl border-2 border-border rounded-full p-6 md:p-8 shadow-2xl">
                  <div className="space-y-2 text-center">
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#09AD42] to-[#15ACCD] bg-clip-text text-transparent">
                      20+
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground font-medium">
                      Clients actifs
                    </div>
                    <div className="flex items-center justify-center gap-3 pt-1">
                      <div className="text-center">
                        <div className="text-lg md:text-xl font-bold text-[#15ACCD]">8+</div>
                        <div className="text-[10px] md:text-xs text-muted-foreground">Secteurs</div>
                      </div>
                      <div className="w-px h-6 bg-border" />
                      <div className="text-center">
                        <div className="text-lg md:text-xl font-bold text-[#09AD42]">98%</div>
                        <div className="text-[10px] md:text-xs text-muted-foreground">Satisf.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Container rotatif pour les logos */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {clients.map((client, index) => {
                const angle = (index * 360) / clients.length
                const radius = 40
                const angleRad = ((angle - 90) * Math.PI) / 180
                const x = 50 + radius * Math.cos(angleRad)
                const y = 50 + radius * Math.sin(angleRad)

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.6 + index * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      position: "absolute",
                      left: `${x}%`,
                      top: `${y}%`,
                    }}
                    className="group -translate-x-1/2 -translate-y-1/2"
                  >
                    {/* Counter-rotation pour garder les logos droits */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      whileHover={{ scale: 1.2, zIndex: 30 }}
                      className="relative w-12 h-12 md:w-14 md:h-14"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-[#15ACCD] via-[#CD1E72] to-[#09AD42] rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
                      
                      <div className="relative w-full h-full bg-white rounded-xl p-1.5 shadow-lg border border-border group-hover:border-primary/50 transition-all duration-300">
                        <Image
                          src={client.logo}
                          alt={`Logo ${client.name}`}
                          width={64}
                          height={64}
                          className="w-full h-full object-contain"
                        />
                        
                        {/* Tooltip au hover */}
                        <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 group-hover:bottom-full group-hover:mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
                          <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg px-3 py-1 text-xs font-medium text-foreground whitespace-nowrap shadow-xl">
                            {client.name}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
