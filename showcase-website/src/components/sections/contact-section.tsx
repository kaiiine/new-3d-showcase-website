"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isMobile, setIsMobile] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    // lier l'api pour envoyer le form
  }

  return (
    <section data-snap id="contact" ref={ref} className="relative py-32 pb-0 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC15_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>
      {!isMobile ? (
        <>
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute w-32 h-32 bg-primary/20 rounded-full blur-3xl"
              animate={{
                x: [0, 30, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute right-0 bottom-0 w-24 h-24 bg-accent/20 rounded-full blur-3xl"
              animate={{
                x: [0, -20, 0],
                y: [0, 20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </div>
          
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#E91E63] rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F6C90E] rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
        </>
      ) : (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#E91E63] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F6C90E] rounded-full blur-3xl" />
        </div>
      )}

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
                Parlons de votre{" "}
                <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
                  projet
                </span>
              </h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Prêt à donner vie à vos idées ? Contactez-nous et discutons de votre projet ensemble.
              </p>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4F83CC] to-[#E91E63] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Email</p>
                  <p className="text-foreground font-semibold">info@epfprojets.com</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E91E63] to-[#F6C90E] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Téléphone</p>
                  <p className="text-foreground font-semibold">+33 7 82 55 97 23</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F6C90E] to-[#4F83CC] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Adresse</p>
                  <p className="text-foreground font-semibold">55 Av. du Président Wilson, 94230 Cachan</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-card/50 backdrop-blur-md border border-border shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-foreground font-medium">
                    Nom complet
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-foreground font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="prenom.nom@exemple.fr"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="text-foreground font-medium">
                    Entreprise
                  </label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Votre entreprise"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-foreground font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Parlez-nous de votre projet..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl min-h-32 resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-[#E91E63] to-[#F6C90E] text-white hover:opacity-90 rounded-xl h-12 font-semibold shadow-lg shadow-[#E91E63]/20 transition-all duration-300 hover:scale-105"
                >
                  Envoyer le message
                  <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
