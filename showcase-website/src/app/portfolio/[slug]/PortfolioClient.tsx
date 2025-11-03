"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  Lightbulb,
  Target,
  TrendingUp,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { getProjectBySlug } from "@/types/PortfolioType"
import { notFound } from "next/navigation"
import { useRef } from "react"
import { useLenisSnap } from "@/hooks/useLenisSnap"
import { useRouter } from "next/navigation"

export default function PortfolioClient({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const project = getProjectBySlug(params.slug)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  function handleBack() {
    sessionStorage.setItem("scrollTo", "portfolio")
    if (history.length > 1) {
      router.back()
    } else {
      router.push("/", { scroll: false })
    }
  }

  
  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  // Initialiser Lenis Snap
  useLenisSnap(scrollContainerRef, {
    duration: 1.2,
    wheelThreshold: 200,
    idleDelay: 250,
  })

  if (!project) {
    notFound()
  }

  return (
    <main className="relative h-screen overflow-hidden">
      <div ref={scrollContainerRef} className="relative h-screen overflow-hidden lenis lenis-smooth">
        <div id="lenis-content" className="min-h-screen bg-background">
      {/* Hero Section with Parallax */}
      <motion.section
        ref={heroRef}
        data-snap
        style={{ opacity, scale }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" priority />
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-90`} />
        </div>

        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        </div>

        {/* Content */}
        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl"
          >

              <Button variant="ghost" className="mb-8 text-white hover:bg-white/20 backdrop-blur-sm" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour au portfolio
              </Button>


            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-6"
            >
              {project.category}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance"
            >
              {project.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl md:text-2xl text-white/90 mb-8 text-pretty"
            >
              {project.longDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-6"
            >
              <div className="flex items-center gap-2 text-white/90">
                <User className="w-5 h-5" />
                <span className="font-medium">{project.client}</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">{project.year}</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Clock className="w-5 h-5" />
                <span className="font-medium">{project.duration}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Technologies & Challenges/Solutions/Results Combined */}
      <section data-snap className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-[#E91E63] rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F6C90E] rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
          {/* Technologies Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Technologies utilisées</h2>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4 mb-20"
            >
              {project.technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.03 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-6 py-3 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 backdrop-blur-sm"
                >
                  <span className="font-medium text-foreground">{tech}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/20 backdrop-blur-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E91E63] to-[#F6C90E] flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Défis</h3>
              <ul className="space-y-4">
                {project.challenges.map((challenge, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E91E63] mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground leading-relaxed">{challenge}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-accent/5 to-transparent border border-accent/20 backdrop-blur-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4F83CC] to-[#E91E63] flex items-center justify-center mb-6">
                <Lightbulb className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Solutions</h3>
              <ul className="space-y-4">
                {project.solutions.map((solution, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#4F83CC] mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground leading-relaxed">{solution}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-secondary/5 to-transparent border border-secondary/20 backdrop-blur-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F6C90E] to-[#4F83CC] flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Résultats</h3>
              <ul className="space-y-4">
                {project.results.map((result, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#4CAF50] mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground leading-relaxed font-medium">{result}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery & Testimonial Combined */}
      <section data-snap className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-accent/5 to-background">
        <motion.div
          initial={{ opacity: 0.6 }}
          whileInView={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: "easeOut" }
          }}
          viewport={{ once: true, amount: 0.1 }}
          className="absolute inset-0 z-20 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20"
        />

        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Galerie du projet</h2>
            <p className="text-lg text-muted-foreground mb-8">Découvrez le projet en images</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {project.gallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${project.title} - Image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          {project.testimonial && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center mt-16"
            >
              <div className="mb-6">
                <svg className="w-12 h-12 mx-auto text-accent opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <p className="text-xl md:text-2xl font-medium mb-6 text-balance leading-relaxed">
                "{project.testimonial.quote}"
              </p>

              <div>
                <p className="font-bold text-lg">{project.testimonial.author}</p>
                <p className="text-muted-foreground">{project.testimonial.role}</p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section data-snap className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4F83CC] via-[#E91E63] to-[#F6C90E] opacity-90" />

        <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Prêt à lancer votre projet ?</h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto text-pretty">
              Discutons de vos ambitions et créons ensemble quelque chose d'exceptionnel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact">
                <Button size="lg" className="bg-white text-[#0A2342] hover:bg-white/90 rounded-full text-lg px-8">
                  Nous contacter
                  <ExternalLink className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/#portfolio">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/20 rounded-full text-lg px-8 bg-transparent"
                >
                  Voir plus de projets
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
        </div>
      </div>
    </main>
  )
}
