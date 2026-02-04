"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { calculateRoundedRectPath } from "@/types/client"

const testimonials = [
  {
    name: "Hamza",
    role: "Fondateur",
    company: "BMH Color",
    image: "/logoPartner/edljc.png",
    text: "Une équipe exceptionnelle qui a su comprendre nos besoins et livrer des résultats au-delà de nos attentes. Leur expertise technique et leur professionnalisme sont remarquables.",
  },
  {
    name: "Thomas Dubois",
    role: "CEO",
    company: "Quantum Dynamics",
    image: "/logoPartner/edljc.png",
    text: "EPF Projets nous a accompagnés dans notre transformation digitale avec brio. Leur approche méthodique et leur capacité d'innovation ont été déterminantes pour notre succès.",
  },
  {
    name: "Marie Lefevre",
    role: "Responsable Innovation",
    company: "GreenFlow Energy",
    image: "/logoPartner/edljc.png",
    text: "Un partenariat exceptionnel ! L'équipe est réactive, créative et toujours à l'écoute. Nous avons enfin trouvé un prestataire de confiance pour nos projets stratégiques.",
  },
  {
    name: "Alexandre Bernard",
    role: "Directeur des Opérations",
    company: "DataSphere Analytics",
    image: "/logoPartner/edljc.png",
    text: "La qualité du travail fourni et le respect des délais sont impressionnants. EPF Projets combine parfaitement expertise technique et compréhension business.",
  },
  {
    name: "Camille Rousseau",
    role: "CTO",
    company: "Nexus Innovation",
    image: "/logoPartner/edljc.png",
    text: "Leur approche pluridisciplinaire nous a permis d'aborder nos challenges sous un angle nouveau. Une collaboration enrichissante qui a dépassé toutes nos attentes.",
  },
]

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

const RECT_WIDTH = 800
const RECT_HEIGHT = 480
const CORNER_RADIUS = 125
const ANIMATION_DURATION = 30



export default function TestimonialsWithClientsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    if (isPaused || !isInView) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isPaused, isInView])

  return (
    <section
      data-snap
      id="client"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex items-center justify-center py-16 md:py-24"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      </div>

      {!isMobile ? (
        <>
          <motion.div
            className="absolute top-1/4 left-10 w-72 h-72 bg-[#CD1E72]/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-10 w-72 h-72 bg-[#15ACCD]/10 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          />
        </>
      ) : (
        <>
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#CD1E72]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-[#15ACCD]/10 rounded-full blur-3xl" />
        </>
      )}

      <div 
        className="container relative z-10 mx-auto px-4 md:px-6 lg:px-10 flex flex-col h-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-4 md:mb-6 space-y-3 md:space-y-4"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            Ils nous font{" "}
            <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
              confiance
            </span>
          </h2>
          
          <p className="text-sm md:text-base lg:text-lg max-w-2xl mx-auto text-muted-foreground">
            Plus de 20 entreprises qui partagent leur expérience
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto flex-1 flex items-center justify-center mt-4 md:mt-6 lg:mt-8">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {clients.map((client, index) => {
              const points = calculateRoundedRectPath(index / clients.length, RECT_WIDTH, RECT_HEIGHT, CORNER_RADIUS)
              return (
                <motion.div
                  key={`rotating-${index}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ opacity: { duration: 0.5, delay: 0.05 * index }, scale: { duration: 0.5, delay: 0.05 * index } }}
                  className="absolute top-1/2 left-1/2 pointer-events-auto z-10"
                >
                  <motion.div
                    animate={{ x: points.map(p => p.x), y: points.map(p => p.y) }}
                    transition={{ duration: ANIMATION_DURATION, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="group -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="relative w-12 h-12 md:w-14 md:h-14">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#15ACCD] via-[#CD1E72] to-[#09AD42] rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
                      <motion.div 
                        className="relative w-full h-full bg-white rounded-xl p-2 shadow-lg border border-border group-hover:border-primary/50 transition-all duration-300"
                        whileHover={{ scale: 1.15, zIndex: 50 }}
                      >
                        <Image
                          src={client.logo}
                          alt={`Logo ${client.name}`}
                          width={64}
                          height={64}
                          className="w-full h-full object-contain"
                        />
                      </motion.div>
                      <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
                        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg px-2 py-1 text-xs font-medium text-foreground whitespace-nowrap shadow-xl">
                          {client.name}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          <div className="flex items-center justify-center relative z-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-full max-w-2xl"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[#CD1E72] via-[#15ACCD] to-[#F0CA28] rounded-3xl blur-xl opacity-20" />

              <div className="relative bg-card/95 backdrop-blur-xl border border-border rounded-2xl md:rounded-3xl p-4 md:p-6 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC03_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC03_1px,transparent_1px)] bg-[size:2rem_2rem]" />

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute top-6 left-6 w-12 h-12 rounded-xl bg-gradient-to-br from-[#CD1E72]/10 to-[#15ACCD]/10 flex items-center justify-center"
                >
                  <Quote className="w-6 h-6 text-[#CD1E72]" />
                </motion.div>

                <div className="relative z-10">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-3 md:space-y-5"
                  >
                    <p className="text-xs md:text-sm lg:text-base mt-8 md:mt-10 text-center text-foreground/90 leading-relaxed font-light">
                      &quot;{testimonials[currentIndex].text}&quot;
                    </p>

                    <div className="flex flex-col items-center gap-3 pt-4">
                      <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#CD1E72] to-[#15ACCD] rounded-full blur opacity-50" />
                        
                        <div className="relative w-16 h-16 md:w-18 md:h-18 rounded-full bg-white p-2 ring-2 ring-border overflow-hidden">
                          <Image
                            src={testimonials[currentIndex].image}
                            alt={testimonials[currentIndex].name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                      </div>

                      <div className="text-center">
                        <h4 className="text-lg md:text-xl font-bold text-foreground">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-sm md:text-base text-muted-foreground">
                          {testimonials[currentIndex].role}
                        </p>
                        <p className="text-sm md:text-base font-medium text-primary">
                          {testimonials[currentIndex].company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="relative z-10 flex justify-center items-center gap-4 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prevTestimonial}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-[#CD1E72]/10 to-[#CD1E72]/5 border border-[#CD1E72]/20 flex items-center justify-center hover:border-[#CD1E72]/40 transition-all duration-300 group"
                  >
                    <ChevronLeft className="w-5 h-5 text-[#CD1E72] group-hover:scale-110 transition-transform" />
                  </motion.button>

                  <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className="relative group"
                      >
                        <div
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentIndex
                              ? "bg-gradient-to-r from-[#CD1E72] to-[#15ACCD] w-8"
                              : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={nextTestimonial}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-[#15ACCD]/10 to-[#15ACCD]/5 border border-[#15ACCD]/20 flex items-center justify-center hover:border-[#15ACCD]/40 transition-all duration-300 group"
                  >
                    <ChevronRight className="w-5 h-5 text-[#15ACCD] group-hover:scale-110 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
