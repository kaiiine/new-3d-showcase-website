"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const clients = [
  { name: "AAI", logo: "/logoEntreprise/AAI.png" },
  { name: "ARC", logo: "/logoEntreprise/ARC.png" },
  { name: "Airwell", logo: "/logoEntreprise/Airwell.png" },
  { name: "Alten", logo: "/logoEntreprise/Alten.png" },
  { name: "Aventurines", logo: "/logoEntreprise/Aventurines.png" },
  { name: "BilletRéduc", logo: "/logoEntreprise/BilletRéduc.png" },
  { name: "Bouygues", logo: "/logoEntreprise/Bouygues.png" },
  { name: "Clamart", logo: "/logoEntreprise/Clamart.png" },
  { name: "Compelma", logo: "/logoEntreprise/Compelma.png" },
  { name: "Dassault", logo: "/logoEntreprise/Dassault.png" },
  { name: "EDF", logo: "/logoEntreprise/EDF.png" },
  { name: "EPF", logo: "/logoEntreprise/EPF.png" },
  { name: "Eiffage", logo: "/logoEntreprise/Eiffage.png" },
  { name: "GRDF", logo: "/logoEntreprise/GRDF.png" },
  { name: "GTM", logo: "/logoEntreprise/GTM.png" },
  { name: "Linkcity", logo: "/logoEntreprise/Linkcity.png" },
  { name: "Nové", logo: "/logoEntreprise/Nové.png" },
  { name: "SCC", logo: "/logoEntreprise/SCC.png" },
  { name: "TR", logo: "/logoEntreprise/TR.png" },
  { name: "Waltefaugle", logo: "/logoEntreprise/Waltefaugle.png" },
]

const firstRow = clients.slice(0, 10)
const secondRow = clients.slice(10, 20)

function LogoCard({ client, index }: { client: typeof clients[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ scale: 1.08, y: -8 }}
      className="group relative flex-shrink-0"
    >
      <div className="absolute -inset-2 bg-gradient-to-r from-[#15ACCD] via-[#CD1E72] to-[#F0CA28] rounded-3xl opacity-0 group-hover:opacity-60 blur-xl transition-all duration-500" />
      
      <div className="relative w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 bg-card/80 backdrop-blur-xl rounded-2xl p-3 md:p-5 border border-border/50 group-hover:border-[#15ACCD]/50 transition-all duration-500 shadow-2xl group-hover:shadow-[#15ACCD]/20">
        <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src={client.logo || "/placeholder.svg"}
            alt={`Logo ${client.name}`}
            width={120}
            height={120}
            className="w-full h-full object-contain filter group-hover:brightness-110 transition-all duration-300"
          />
        </div>
      </div>
    </motion.div>
  )
}

function InfiniteMarquee({ items, direction = "left", speed = 30 }: { items: typeof clients; direction?: "left" | "right"; speed?: number }) {
  return (
    <div className="relative overflow-hidden w-full">
      <div className="absolute left-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      
      <motion.div
        className="flex gap-5 md:gap-6 lg:gap-8"
        animate={{ x: direction === "left" ? [0, -50 * items.length * 3] : [-50 * items.length * 3, 0] }}
        transition={{
          x: {
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
      >
        {[...items, ...items, ...items].map((client, index) => (
          <LogoCard key={`${client.name}-${index}`} client={client} index={index % items.length} />
        ))}
      </motion.div>
    </div>
  )
}

export default function TestimonialsWithClientsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="client"
      data-snap
      ref={sectionRef}
      className="relative lg:h-screen min-h-screen overflow-y-auto py-20 md:py-28"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(21,172,205,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_80%_80%,rgba(205,30,114,0.1),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_20%_100%,rgba(240,202,40,0.08),transparent)]" />
      </div>

      <motion.div
        className="absolute top-20 left-[10%] w-96 h-96 bg-[#15ACCD]/10 rounded-full blur-[120px]"
        animate={{ 
          scale: [1, 1.3, 1], 
          x: [0, 100, 0], 
          y: [0, 50, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-[10%] w-96 h-96 bg-[#CD1E72]/10 rounded-full blur-[120px]"
        animate={{ 
          scale: [1.3, 1, 1.3], 
          x: [0, -100, 0], 
          y: [0, -50, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 5 }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-10 flex flex-col justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16 lg:mb-20 space-y-4 md:space-y-6"
        >
          <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-balance leading-tight">
            Ils nous font{" "}
            <span className="bg-gradient-to-r from-[#15ACCD] via-[#CD1E72] to-[#F0CA28] bg-clip-text text-transparent">
              confiance
            </span>
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Des entreprises leaders qui font appel à notre expertise pour leurs projets les plus ambitieux
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="space-y-6 md:space-y-8"
        >
          <InfiniteMarquee items={firstRow} direction="left" speed={40} />
          <InfiniteMarquee items={secondRow} direction="right" speed={45} />
        </motion.div>
      </div>
    </section>
  )
}
