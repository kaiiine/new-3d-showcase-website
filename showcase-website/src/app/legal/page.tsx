"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Building2, Mail, FileText, Globe, Shield } from "lucide-react"
import Link from "next/link"

export default function LegalPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])

  const legalSections = [
    {
      icon: Building2,
      title: "Informations légales",
      content: [
        { label: "Raison sociale", value: "EPF Projets" },
        { label: "Statut juridique", value: "Association régie par la loi de 1901" },
        { label: "Membre", value: "Confédération Nationale des Junior-Entreprises (CNJE)" },
      ],
      gradient: "from-[#4F83CC] to-[#E91E63]"
    },
    {
      icon: Mail,
      title: "Coordonnées",
      content: [
        { label: "Adresse", value: "55 avenue du Président Wilson, 94230 Cachan" },
        { label: "E-mail", value: "info@epfprojets.com", link: "mailto:info@epfprojets.com" },
        { label: "E-mail Président", value: "president@epfprojets.com", link: "mailto:president@epfprojets.com" },
      ],
      gradient: "from-[#E91E63] to-[#F6C90E]"
    },
    {
      icon: FileText,
      title: "Identifiants",
      content: [
        { label: "N° SIRET", value: "488 421 926 00 20" },
        { label: "N° Id Intra-Communautaire", value: "FR86488421926" },
      ],
      gradient: "from-[#F6C90E] to-[#4F83CC]"
    },
    {
      icon: Globe,
      title: "Hébergement",
      content: [
        { label: "Hébergeur", value: "OVH" },
        { label: "Adresse", value: "2 rue Kellermann - 59100 Roubaix - France" },
      ],
      gradient: "from-[#4F83CC] to-[#F6C90E]"
    },
    {
      icon: Shield,
      title: "Publication",
      content: [
        { label: "Directeur de publication", value: "Le président en mandat de la structure" },
        { label: "Contact", value: "president@epfprojets.com", link: "mailto:president@epfprojets.com" },
      ],
      gradient: "from-[#E91E63] to-[#4F83CC]"
    }
  ]

  return (
    <div ref={containerRef} className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC08_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <motion.div
          className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#4F83CC] rounded-full blur-[150px] opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#E91E63] rounded-full blur-[150px] opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F6C90E] rounded-full blur-[180px] opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Header with Back Button */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 pt-8 px-6 md:px-12"
      >
        <Link href="/">
          <Button
            variant="ghost"
            className="group hover:bg-card/50 backdrop-blur-sm border border-border/50 transition-all duration-300"
          >
            <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Retour à l&apos;accueil
          </Button>
        </Link>
      </motion.div>

      {/* Hero Section */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 pt-20 pb-32 px-6 md:px-12"
      >
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
          >
            <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
              Mentions
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#4F83CC] via-[#E91E63] to-[#F6C90E] bg-clip-text text-transparent">
              légales
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance"
          >
            Transparence et conformité au cœur de notre engagement
          </motion.p>
        </div>
      </motion.div>

      {/* Content Sections */}
      <div className="relative z-10 px-6 md:px-12 pb-32">
        <div className="max-w-6xl mx-auto space-y-8">
          {legalSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-3xl bg-card/30 backdrop-blur-xl border border-border/50 p-8 md:p-10 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${section.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <section.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {section.content.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 p-4 rounded-xl bg-background/50 backdrop-blur-sm border border-border/30 hover:border-border/60 transition-colors duration-300"
                      >
                        <span className="text-muted-foreground font-medium min-w-[180px]">
                          {item.label}
                        </span>
                        <span className="text-foreground font-semibold flex-1">
                          {item.link ? (
                            <a
                              href={item.link}
                              className="hover:text-primary transition-colors duration-300 hover:underline underline-offset-4"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} rounded-full blur-3xl group-hover:blur-2xl transition-all duration-500`} />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-6 md:px-12 pb-32"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="relative p-12 md:p-16 rounded-3xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-border/50 overflow-hidden group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4F83CC]/10 via-[#E91E63]/10 to-[#F6C90E]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10 space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground">
                Une question sur nos mentions légales ?
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Notre équipe est à votre disposition pour répondre à toutes vos interrogations
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Link href="/#contact">
                  <Button
                    size="lg"
                    className="group bg-gradient-to-r from-[#E91E63] to-[#F6C90E] text-white hover:opacity-90 rounded-xl h-14 px-8 font-semibold shadow-lg shadow-[#E91E63]/20 transition-all duration-300 hover:scale-105"
                  >
                    Nous contacter
                    <ArrowLeft className="ml-2 w-5 h-5 rotate-180 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 rounded-xl border-border/50 hover:bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-105"
                  >
                    Retour à l&apos;accueil
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-border/50 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
