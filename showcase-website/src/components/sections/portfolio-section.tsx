"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Briefcase } from "lucide-react"
import { project } from "@/types/PortfolioType"
import Image from "next/image"
import Link from "next/link"

export default function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [firstView, setFirstView] = useState(false)

  return (
    <motion.section 
      id="portfolio"
      data-snap 
      ref={ref} 
      className="relative h-screen py-16 md:py-20 bg-background overflow-hidden"
      initial="initial"
      whileInView="show"
      viewport={{once:true, amount:0.35}}
    >
      {/* --- Rideau qui s’ouvre vers le haut --- */}
          <motion.div
            variants={{
              initial: { y: "0%" },
              show: {
                y: "-100%",
                transition: { duration: 1.5, ease: [0.83, 0, 0.17, 1] },
              },
            }}
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 opacity-90"
            style={{ willChange: "transform" }}
          />
      <div className="container relative mx-auto  px-6 md:px-12 lg:px-24 max-w-7xl mt-5">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 space-y-3"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-4 md:mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 md:px-6 py-1.5 md:py-2 rounded-full bg-[#4F83CC]/10 border border-[#4F83CC]/30 text-xs md:text-sm font-semibold bg-gradient-to-r from-[#4F83CC] to-[#E91E63] bg-clip-text text-transparent backdrop-blur-sm">
              <Briefcase className="w-4 h-4 text-[#4F83CC] animate-pulse" style={{ color: '#4F83CC' }} />
              Nos projets
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground text-balance">
            Nos{" "}
            <span className="bg-gradient-to-r from-[#4F83CC] to-[#E91E63] bg-clip-text text-transparent">
              réalisations
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Découvrez quelques projets qui illustrent notre savoir-faire
          </p>
        </motion.div>

        {/* Portfolio grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto z-0">
          {project.map((projects, index) => (
            <Link key={index} href={`/portfolio/${projects.slug}`}>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative aspect-[5/4] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
            >
              {/* Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={projects.image || "/placeholder.svg"}
                  alt={projects.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${projects.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-0`}
              />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end z-0">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={hoveredIndex === index ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-1"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                    {projects.category}
                  </span>
                </motion.div>

                <h3 className="text-xl md:text-2xl font-bold text-white mt-3">{projects.title}</h3>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={hoveredIndex === index ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-4 right-4"
                >
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ExternalLink className="w-5 h-5 text-white" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
