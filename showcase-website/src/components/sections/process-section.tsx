"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { Search, Lightbulb, Code2, Rocket, Award } from "lucide-react"
import { useNestedScroll } from "@/hooks/useNestedScroll"
import Link from "next/link"

const processSteps = [
  {
    icon: Search,
    title: "Découverte",
    description: "Analyse approfondie de vos besoins et définition des objectifs",
    color: "from-[#4F83CC] to-[#0A2342]",
    href: "/presta/it",
  },
  {
    icon: Lightbulb,
    title: "Conception",
    description: "Idéation créative et élaboration de solutions sur mesure",
    color: "from-[#E91E63] to-[#F6C90E]",
    href: "",
  },
  {
    icon: Code2,
    title: "Développement",
    description: "Réalisation technique avec expertise et rigueur",
    color: "from-[#4F83CC] to-[#E91E63]",
    href: "",
  },
  {
    icon: Rocket,
    title: "Lancement",
    description: "Déploiement et accompagnement pour un succès durable",
    color: "from-[#F6C90E] to-[#4F83CC]",
    href: "",
  },
]

export default function ProcessSection() {
  const scrollRef = useNestedScroll()
  const isInView = useInView(scrollRef, { once: true, margin: "-100px" })

  return (
    <section data-snap id="expertise" ref={scrollRef} className="relative h-screen overflow-y-auto py-32">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#E91E63] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F6C90E] rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
      { /* #004A7F */}
      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-4 md:mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 md:px-6 py-1.5 md:py-2 rounded-full bg-[#F6C90E]/10 border border-[#F6C90E]/30 text-xs md:text-sm font-semibold bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent backdrop-blur-sm">
              <Award className="w-4 h-4 text-[#F6C90E] animate-pulse" style={{ color: '#F6C90E' }} />
              Nos prestations
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-balance">
            Notre{" "}
            <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
              expertise
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto text-pretty">
            Une pluridisciplinarité au service de vos ambitions.
            <br />
            Ensemble, transformons vos idées en réalisations concrètes
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#4F83CC] via-[#E91E63] to-[#F6C90E] hidden lg:block" />

          <div className="space-y-24">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className="flex-1 text-center lg:text-left">
                  <div className={`inline-block p-8 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20`}>
                    <div className="space-y-4">
                      <div className={`w-16 h-16 mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br ${step.color} p-0.5`}>
                        <div className="w-full h-full rounded-2xl bg-[#0A2342] flex items-center justify-center">
                          <step.icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <Link href={{pathname: step.href}} className="text-3xl font-bold text-white relative inline-block group">
                        {step.title}
                        <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-[#F6C90E] to-[#E91E63] transition-all duration-500 ease-out group-hover:w-full" />
                      </Link>
                      <p className="text-white/70 leading-relaxed max-w-md">{step.description}</p>
                    </div>
                  </div>
                </div>

                {/* Step number */}
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">{index + 1}</span>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
