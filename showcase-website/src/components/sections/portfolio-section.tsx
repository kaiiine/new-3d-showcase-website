"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { useMobile } from "@/hooks/useMobile"
import { Divide, ExternalLink } from "lucide-react"
import { project } from "@/types/PortfolioType"
import Image from "next/image"
import Link from "next/link"

export default function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const viewPort = (useMobile() === false ? 0.35 : 0.18 )


  return (
    <motion.section 
      id="portfolio"
      data-snap 
      ref={ref} 
      className="relative lg:min-h-screen pt-20 md:pt-28 pb-14 md:pb-18 flex items-center bg-background overflow-hidden"
      initial="initial"
      whileInView="show"
      viewport={{once:true, amount: viewPort}}
    >
          {!useMobile() && 
            (<motion.div
            variants={{
              initial: { y: "0%" },
              show: {
                y: "-100%",
                transition: { duration: 1.5, ease: [0.83, 0, 0.17, 1] },
              },
            }}
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 opacity-90"
            style={{ willChange: "transform" }}
          />)}
          
      <div className="container relative mx-auto px-4 md:px-6 lg:px-10 max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-12 lg:mb-14 space-y-3 md:space-y-4"
        >
          <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
            Nos{" "}
            <span className="bg-gradient-to-r from-[#4F83CC] to-[#E91E63] bg-clip-text text-transparent">
              réalisations
            </span>
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Découvrez quelques projets qui illustrent notre savoir-faire
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-5 max-w-5xl mx-auto z-0">
          {project.map((projects, index) => (
            <Link key={index} href={`/portfolio/${projects.slug}`}>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative aspect-[3/2] rounded-xl md:rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src={projects.image || "/placeholder.svg"}
                  alt={projects.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div
                className={`absolute inset-0 bg-gradient-to-br ${projects.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-0`}
              />

              <div className="absolute inset-0 p-4 md:p-5 flex flex-col justify-end z-0">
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

                <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mt-2.5">{projects.title}</h3>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={hoveredIndex === index ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-3 right-3"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ExternalLink className="w-4 h-4 md:w-5 md:h-5 text-white" />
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
