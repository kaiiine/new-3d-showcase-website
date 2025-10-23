"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Plateforme E-commerce",
    category: "Développement Web",
    image: "/modern-ecommerce-platform.png",
    gradient: "from-[#4F83CC] to-[#E91E63]",
  },
  {
    title: "Prototype IoT",
    category: "Innovation Tech",
    image: "/iot-device-prototype-with-sensors.png",
    gradient: "from-[#E91E63] to-[#F6C90E]",
  },
  {
    title: "Identité Visuelle",
    category: "Branding",
    image: "/modern-brand-identity.png",
    gradient: "from-[#F6C90E] to-[#4F83CC]",
  },
  {
    title: "Modélisation 3D",
    category: "Design Produit",
    image: "/3d-product-design-rendering.png",
    gradient: "from-[#4F83CC] to-[#0A2342]",
  },
  {
    title: "Application Mobile",
    category: "Développement",
    image: "/mobile-app-interface.png",
    gradient: "from-[#E91E63] to-[#4F83CC]",
  },
  {
    title: "Site Vitrine",
    category: "Web Design",
    image: "/elegant-website-showcase.png",
    gradient: "from-[#F6C90E] to-[#E91E63]",
  },
]

export default function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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
      <div className="container relative mx-auto px-6 md:px-12 lg:px-24 max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 space-y-3"
        >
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
          {projects.map((project, index) => (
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
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-0`}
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
                    {project.category}
                  </span>
                </motion.div>

                <h3 className="text-xl md:text-2xl font-bold text-white mt-3">{project.title}</h3>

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
          ))}
        </div>
      </div>
    </motion.section>
  )
}
