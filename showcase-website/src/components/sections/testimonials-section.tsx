"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { useNested } from "@/hooks/useNested"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "Hamza",
    role: "Fodateur",
    company: "BMH Color",
    image: "/edljc.png",
    rating: 5,
    text: "Une équipe exceptionnelle qui a su comprendre nos besoins et livrer des résultats au-delà de nos attentes. Leur expertise technique et leur professionnalisme sont remarquables.",
  },
  {
    name: "Thomas Dubois",
    role: "CEO",
    company: "Quantum Dynamics",
    image: "/edljc.png",
    rating: 5,
    text: "EPF Projets nous a accompagnés dans notre transformation digitale avec brio. Leur approche méthodique et leur capacité d'innovation ont été déterminantes pour notre succès.",
  },
  {
    name: "Marie Lefevre",
    role: "Responsable Innovation",
    company: "GreenFlow Energy",
    image: "/edljc.png",
    rating: 5,
    text: "Un partenariat exceptionnel ! L'équipe est réactive, créative et toujours à l'écoute. Nous avons enfin trouvé un prestataire de confiance pour nos projets stratégiques.",
  },
  {
    name: "Alexandre Bernard",
    role: "Directeur des Opérations",
    company: "DataSphere Analytics",
    image: "/edljc.png",
    rating: 5,
    text: "La qualité du travail fourni et le respect des délais sont impressionnants. EPF Projets combine parfaitement expertise technique et compréhension business.",
  },
  {
    name: "Camille Rousseau",
    role: "CTO",
    company: "Nexus Innovation",
    image: "/edljc.png",
    rating: 5,
    text: "Leur approche pluridisciplinaire nous a permis d'aborder nos challenges sous un angle nouveau. Une collaboration enrichissante qui a dépassé toutes nos attentes.",
  },
]

export default function TestimonialsSection() {
  const scrollRef = useNested()
  const isInView = useInView(scrollRef, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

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
      id="testimonials"
      ref={scrollRef}
      className="relative md:h-screen overflow-hidden flex items-center"
    >
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      </div>

      {/* Floating gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-10 w-72 h-72 bg-[#CD1E72]/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-72 h-72 bg-[#15ACCD]/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div 
        className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 h-full flex flex-col justify-center pt-24 md:pt-32 pb-16"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Section header - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 space-y-3"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
            Ce qu'ils disent{" "}
            <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
              de nous
            </span>
          </h2>
          
          <p className="text-base md:text-lg max-w-2xl mx-auto text-muted-foreground">
            Des retours authentiques de nos clients
          </p>
        </motion.div>

        {/* Main testimonial carousel - Compact */}
        <div className="max-w-4xl mx-auto flex-1 flex items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative w-full"
          >
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#CD1E72] via-[#15ACCD] to-[#F0CA28] rounded-3xl blur-xl opacity-20" />

            <div className="relative bg-card/80 backdrop-blur-xl border border-border rounded-3xl p-6 md:p-10 overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC03_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC03_1px,transparent_1px)] bg-[size:2rem_2rem]" />

              {/* Quote icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-[#CD1E72]/10 to-[#15ACCD]/10 flex items-center justify-center"
              >
                <Quote className="w-6 h-6 text-[#CD1E72]" />
              </motion.div>

              <div className="relative z-10">
                {/* Testimonial content */}
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >

                  {/* Testimonial text */}
                  <p className="text-base mt-8 md:text-lg text-center text-foreground/90 leading-relaxed font-light max-w-2xl mx-auto">
                    "{testimonials[currentIndex].text}"
                  </p>

                  {/* Author info */}
                  <div className="flex flex-col items-center gap-3 pt-4">
                    <div className="relative">
                      {/* Avatar glow */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-[#CD1E72] to-[#15ACCD] rounded-full blur opacity-50" />
                      
                      <div className="relative w-16 h-16 rounded-full bg-white p-2 ring-2 ring-border overflow-hidden">
                        <Image
                          src={testimonials[currentIndex].image}
                          alt={testimonials[currentIndex].name}
                          fill
                          className="object-contain p-1"
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <h4 className="text-lg font-bold text-foreground">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentIndex].role}
                      </p>
                      <p className="text-sm font-medium text-primary">
                        {testimonials[currentIndex].company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Navigation buttons */}
              <div className="relative z-10 flex justify-center items-center gap-4 mt-6">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-[#CD1E72]/10 to-[#CD1E72]/5 border border-[#CD1E72]/20 flex items-center justify-center hover:border-[#CD1E72]/40 transition-all duration-300 group"
                >
                  <ChevronLeft className="w-5 h-5 text-[#CD1E72] group-hover:scale-110 transition-transform" />
                </motion.button>

                {/* Dots indicator */}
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

        {/* Bottom stats - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          <div className="text-center p-4 rounded-xl bg-card/40 backdrop-blur-sm border border-border">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#09AD42] to-[#15ACCD] bg-clip-text text-transparent mb-1">
              9.7/10
            </div>
            <div className="text-xs text-muted-foreground">Note moyenne</div>
          </div>
          
          <div className="text-center p-4 rounded-xl bg-card/40 backdrop-blur-sm border border-border">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#15ACCD] to-[#CD1E72] bg-clip-text text-transparent mb-1">
              100%
            </div>
            <div className="text-xs text-muted-foreground">Recommandations</div>
          </div>
          
          <div className="text-center p-4 rounded-xl bg-card/40 backdrop-blur-sm border border-border">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#CD1E72] to-[#F0CA28] bg-clip-text text-transparent mb-1">
              300+
            </div>
            <div className="text-xs text-muted-foreground">Projets réussis</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
