"use client"
import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Database, Cog, TrendingUp, Languages, Leaf, Smartphone } from "lucide-react"
import { useNested } from "@/hooks/useNested"
import Link from "next/link"

const processSteps = [
  {
    icon: Database,
    title: "IT & Data",
    description: "Solutions technologiques et analyse de données pour optimiser votre activité",
    color: "from-[#4F83CC] to-[#15ACCD]",
    href: "",
  },
  {
    icon: Cog,
    title: "Ingénierie des systèmes",
    description: "Conception et optimisation de systèmes complexes et innovants",
    color: "from-[#15ACCD] to-[#09AD42]",
    href: "",
  },
  {
    icon: TrendingUp,
    title: "Conseil",
    description: "Accompagnement stratégique pour développer votre entreprise",
    color: "from-[#09AD42] to-[#F0CA28]",
    href: "",
  },
  {
    icon: Languages,
    title: "Traduction technique",
    description: "Traduction spécialisée de vos documents techniques et scientifiques",
    color: "from-[#F0CA28] to-[#CD1E72]",
    href: "",
  },
  {
    icon: Leaf,
    title: "RSE",
    description: "Responsabilité Sociétale des Entreprises et développement durable",
    color: "from-[#09AD42] to-[#16698C]",
    href: "",
  },
  {
    icon: Smartphone,
    title: "Digital et culture",
    description: "Transformation digitale et innovation culturelle",
    color: "from-[#CD1E72] to-[#4F83CC]",
    href: "",
  },
]

export default function ProcessSection() {
  const scrollRef = useNested()
  const isInView = useInView(scrollRef, { once: true, margin: "-100px" })

  return (
    <section data-snap id="expertise" ref={scrollRef} className="relative lg:h-screen min-h-screen overflow-y-auto py-32">

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#E91E63] rounded-full blur-3xl md:animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F6C90E] rounded-full blur-3xl md:animate-pulse delay-1000" />
      </div>
      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 space-y-4"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance">
            Notre{" "}
            <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
              expertise
            </span>
          </h2>
          <p className="text-xl max-w-2xl mx-auto text-pretty">
            Une pluridisciplinarité au service de vos ambitions.
            <br />
            Ensemble, transformons vos idées en réalisations concrètes
          </p>
        </motion.div>


        <div className="relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#4F83CC] via-[#E91E63] to-[#F6C90E] hidden lg:block" />

          <div className="space-y-24">
            {processSteps.map((step, index) => {
              const StepCard = ({ className = "" }: { className?: string }) => {
                const cardRef = useRef<HTMLDivElement>(null)
                const cardInView = useInView(cardRef, { once: true, margin: "-100px" })
                
                return (
                  <motion.div
                    ref={cardRef}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={cardInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className={className}
                  >
                    <div className={`inline-block p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border`}>
                      <div className="space-y-4">
                        <div className={`w-16 h-16 mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br ${step.color} p-0.5`}>
                          <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                            <step.icon className="w-8 h-8 text-foreground" />
                          </div>
                        </div>
                        <Link href={{pathname: step.href}} className="text-3xl font-bold relative inline-block group text-foreground">
                          {step.title}
                          <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-[#F6C90E] to-[#E91E63] transition-all duration-500 ease-out group-hover:w-full" />
                        </Link>
                        <p className="leading-relaxed max-w-md text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              }

              return (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="relative flex-shrink-0 lg:hidden">
                    <div className="w-20 h-20 rounded-full bg-card backdrop-blur-sm border-2 border-border flex items-center justify-center shadow-lg">
                      <span className="text-3xl font-bold text-foreground">{index + 1}</span>
                    </div>
                  </div>

                  <StepCard className="flex-1 text-center lg:text-left" />

                  <div className="relative flex-shrink-0 hidden lg:block">
                    <div className="w-20 h-20 rounded-full bg-card backdrop-blur-sm border-2 border-border flex items-center justify-center shadow-lg">
                      <span className="text-3xl font-bold text-foreground">{index + 1}</span>
                    </div>
                  </div>

                  <div className="flex-1 hidden lg:block" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
