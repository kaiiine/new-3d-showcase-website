"use client"
import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Database, Cog, TrendingUp, Leaf, Smartphone } from "lucide-react"
import { useNested } from "@/hooks/useNested"
import Link from "next/link"

const processSteps = [
  {
    icon: Database,
    title: "IT & Data",
    description: "Forte de son expérience, EPF Projets vous accompagne dans votre transformation digitale afin de vous aider à créer de la valeur par la réalisation de sites, d'applications et de bases de données.",
    color: "from-[#4F83CC] to-[#15ACCD]",
    href: "",
  },
  {
    icon: Cog,
    title: "Ingénierie & Systèmes",
    description: "Nous vous proposons des études sur mesure, adaptées à votre besoin, qu'il s'agisse d'analyse fonctionnelle, de modélisation, de dimensionnement ou encore d'impression 3D.",
    color: "from-[#15ACCD] to-[#09AD42]",
    href: "",
  },
  {
    icon: TrendingUp,
    title: "Conseil & Entrepreneuriat",
    description: "Grâce à une analyse de vos processus afin d'identifier les pistes d'amélioration, nous vous accompagnons dans vos études de marché, études de faisabilité, business plans, enquêtes de satisfaction ou encore par des visites mystères.",
    color: "from-[#09AD42] to-[#F0CA28]",
    href: "",
  },
  {
    icon: Leaf,
    title: "Ingénierie & RSE",
    description: "L'ingénierie éco-responsable vous permet de développer votre entreprise en adéquation avec des enjeux sociaux et environnementaux. Nous réalisons des calculs thermiques, aménagements de site mais aussi de l'accompagnement dans votre stratégie RSE.",
    color: "from-[#09AD42] to-[#16698C]",
    href: "",
  },
  {
    icon: Smartphone,
    title: "Digitalisation de la culture",
    description: "Par ce partenariat de qualité alliant culture et numérique, EPF Projets et l'École du Louvre Junior Conseil s'allient pour vous proposer des plateformes d'archivage, des applications d'aide à la visite, des QR codes et des sites pour le mécénat.",
    color: "from-[#CD1E72] to-[#4F83CC]",
    href: "",
  },
]

export default function ProcessSection() {
  const scrollRef = useNested()
  const isInView = useInView(scrollRef, { once: true, margin: "-100px" })

  return (
    <section data-snap id="expertise" ref={scrollRef} className="relative lg:h-screen min-h-screen overflow-y-auto py-20 lg:py-28">

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#E91E63] rounded-full blur-3xl md:animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F6C90E] rounded-full blur-3xl md:animate-pulse delay-1000" />
      </div>
      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-16 lg:mb-20 space-y-3 md:space-y-4"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            Notre{" "}
            <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
              expertise
            </span>
          </h2>
          <p className="text-sm md:text-base lg:text-lg max-w-2xl mx-auto text-pretty text-muted-foreground">
            Une pluridisciplinarité au service de vos ambitions.
            <br />
            Ensemble, transformons vos idées en réalisations concrètes
          </p>
        </motion.div>


        <div className="relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#4F83CC] via-[#E91E63] to-[#F6C90E] hidden lg:block" />

          <div className="space-y-12 md:space-y-16 lg:space-y-20">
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
                    <div className={`inline-block p-5 md:p-6 lg:p-7 rounded-2xl md:rounded-3xl bg-card/50 backdrop-blur-sm border border-border hover:border-border/80 transition-all duration-300`}>
                      <div className="space-y-3 md:space-y-4">
                        <div className={`w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 mx-auto lg:mx-0 rounded-xl md:rounded-2xl bg-gradient-to-br ${step.color} p-0.5`}>
                          <div className="w-full h-full rounded-xl md:rounded-2xl bg-background flex items-center justify-center">
                            <step.icon className="w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-foreground" />
                          </div>
                        </div>
                        <Link href={{pathname: step.href}} className="text-lg md:text-xl lg:text-2xl font-bold relative inline-block group text-foreground">
                          {step.title}
                          <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-[#F6C90E] to-[#E91E63] transition-all duration-500 ease-out group-hover:w-full" />
                        </Link>
                        <p className="text-xs md:text-sm lg:text-base leading-relaxed max-w-md text-muted-foreground">
                          {step.description}
                          {index === 4 && (
                            <>
                              <span className="block w-32 h-[3px] bg-gradient-to-r from-[#CD1E72] via-[#4F83CC]/70 to-transparent my-5 rounded-full" />
                              <span className="block text-sm italic">
                                En partenariat avec{" "}
                                <a 
                                  href="https://www.ecoledulouvre.fr/junior-conseil" 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="font-semibold not-italic bg-gradient-to-r from-[#CD1E72] to-[#4F83CC] bg-clip-text text-transparent hover:opacity-70 transition-opacity underline decoration-[#4F83CC]/30 underline-offset-4"
                                >
                                  l&apos;École du Louvre Junior Conseil
                                </a>
                              </span>
                            </>
                          )}
                        </p>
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
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-card backdrop-blur-sm border-2 border-border flex items-center justify-center shadow-lg">
                      <span className="text-xl md:text-2xl font-bold text-foreground">{index + 1}</span>
                    </div>
                  </div>

                  <StepCard className="flex-1 text-center lg:text-left" />

                  <div className="relative flex-shrink-0 hidden lg:block">
                    <div className="w-14 h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18 rounded-full bg-card backdrop-blur-sm border-2 border-border flex items-center justify-center shadow-lg">
                      <span className="text-xl lg:text-2xl xl:text-3xl font-bold text-foreground">{index + 1}</span>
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
