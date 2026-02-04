"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { Handshake, Target, Lightbulb, TrendingUp } from "lucide-react"
import Image from "next/image"

const benefits = [
  {
    icon: Handshake,
    title: "Collaboration stratégique",
    description: "Un partenariat basé sur la confiance et l'excellence",
  },
  {
    icon: Target,
    title: "Objectifs communs",
    description: "Viser l'innovation et la qualité dans chaque projet",
  },
  {
    icon: Lightbulb,
    title: "Expertise partagée",
    description: "Combiner nos savoir-faire pour des solutions optimales",
  },
  {
    icon: TrendingUp,
    title: "Croissance mutuelle",
    description: "Grandir ensemble vers de nouveaux horizons",
  },
]

export default function PartnershipSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [isMobile, setIsMobile] = useState(false)
  
    useEffect(() => {
      setIsMobile(window.innerWidth < 768)
    }, [])

  return (
    <section data-snap id="partnership" ref={sectionRef} className="relative lg:h-screen overflow-hidden flex items-center" >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC15_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>
      {!isMobile ? (
        <>
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-1/4 -left-1/4 w-96 h-96 bg-[#15ACCD]/10 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-[#CD1E72]/10 rounded-full blur-3xl"
              animate={{
                x: [0, -100, 0],
                y: [0, -50, 0],
                scale: [1.2, 1, 1.2],
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 2,
              }}
            />
          </div>
        </>
      ) : (
        <>
          <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-[#15ACCD]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-[#CD1E72]/10 rounded-full blur-3xl" />
        </>
      )}

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-10 h-full flex flex-col justify-center pt-20 md:pt-28 pb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-10 lg:mb-12 space-y-3 md:space-y-4"
        >
          <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-balance">
            Notre partenaire{" "}
            <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
              stratégique
            </span>
          </h2>
          
          <p className="text-sm md:text-base lg:text-lg max-w-2xl mx-auto text-muted-foreground">
            Une alliance fondée sur l&apos;excellence et l&apos;innovation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-5xl mx-auto mb-6 md:mb-7 lg:mb-8 flex-1 flex items-center"
        >
          <div className="relative group w-full">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#15ACCD] via-[#CD1E72] to-[#F0CA28] rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
            
            <div className="relative bg-card/80 backdrop-blur-xl border border-border rounded-2xl md:rounded-3xl p-5 md:p-8 lg:p-10 overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC05_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC05_1px,transparent_1px)] bg-[size:2rem_2rem]" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-7 lg:gap-8">
                <motion.a
                  href="https://www.ecoledulouvrejuniorconseil.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex-shrink-0 relative cursor-pointer"
                >
                  <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-44 lg:h-44 rounded-2xl bg-white p-4 md:p-5 shadow-2xl ring-1 ring-border transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(21,172,205,0.3)]">
                    <Image
                      src="/logoPartner/edljc.png"
                      alt="EDLJC Logo"
                      fill
                      className="object-contain p-2"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#15ACCD]/95 to-[#CD1E72]/95 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center text-white p-4">
                        <div className="text-sm font-semibold mb-2">Visiter le site</div>
                        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.a>

                <div className="flex-1 text-center md:text-left space-y-3 md:space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  >
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2.5 md:mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                      EDLJC
                    </h3>
                    <p className="text-xs md:text-sm lg:text-base text-muted-foreground leading-relaxed">
                      Leader dans son domaine, EDLJC partage notre vision de l&apos;excellence et de l&apos;innovation. 
                      Ensemble, nous développons des solutions qui redéfinissent les standards.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="flex flex-wrap gap-2 justify-center md:justify-start"
                  >
                    <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#15ACCD]/10 to-[#15ACCD]/5 border border-[#15ACCD]/20">
                      <span className="text-xs font-medium text-[#15ACCD]">Innovation</span>
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#09AD42]/10 to-[#09AD42]/5 border border-[#09AD42]/20">
                      <span className="text-xs font-medium text-[#09AD42]">Excellence</span>
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#CD1E72]/10 to-[#CD1E72]/5 border border-[#CD1E72]/20">
                      <span className="text-xs font-medium text-[#CD1E72]">Confiance</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5 max-w-5xl mx-auto"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              className="group"
            >
              <div className="relative h-full p-3 md:p-4 lg:p-5 rounded-xl bg-card/50 backdrop-blur-sm border border-border hover:border-[#15ACCD]/30 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#15ACCD]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 space-y-1.5 md:space-y-2 text-center">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg bg-gradient-to-br from-[#15ACCD]/10 to-[#CD1E72]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 mx-auto">
                    <benefit.icon className="w-5 h-5 md:w-5.5 md:h-5.5 text-[#15ACCD]" />
                  </div>
                  
                  <h4 className="text-sm md:text-base font-bold text-foreground group-hover:text-[#15ACCD] transition-colors duration-300">
                    {benefit.title}
                  </h4>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed hidden md:block">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
