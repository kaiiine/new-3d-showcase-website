"use client"

import type React from "react"
import { formDataInterface } from "@/types/contact"
import { formatMessage } from "@/types/contact"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send, Download, CheckCircle2, XCircle } from "lucide-react"
import Link from "next/link"

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const [notification, setNotification] = useState<{
    show: boolean
    type: "success" | "error"
    message: string
  }>({ show: false, type: "success", message: "" })

  const [formData, setFormData] = useState<formDataInterface>({
    name: "",
    email: "",
    phone: "No phone yet",
    company: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const payload = { data: formatMessage(formData) }
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Erreur Http: ${response.status}`)
      }

      setNotification({
        show: true,
        type: "success",
        message: "✨ Message envoyé avec succès ! Nous vous recontacterons bientôt.",
      })

      setFormData({
        name: "",
        email: "",
        phone: "No phone yet",
        company: "",
        message: "",
      })

      setTimeout(() => {
        setNotification((prev) => ({ ...prev, show: false }))
      }, 5000)
    } catch {
      setNotification({
        show: true,
        type: "error",
        message: "Une erreur est survenue. Veuillez réessayer ou nous contacter directement.",
      })

      setTimeout(() => {
        setNotification((prev) => ({ ...prev, show: false }))
      }, 5000)
    }
  }

  return (
    <section
      data-snap
      id="contact"
      ref={ref}
      className="
        relative
        min-h-screen
        lg:min-h-screen
        xl:h-screen
        overflow-hidden
        pt-20 md:pt-24 xl:pt-28
        pb-6 md:pb-8
      "
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC15_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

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

      {/* ✅ zone scrollable sur lg (1080p), section "full screen" uniquement en xl */}
      <div className="relative z-10 h-full lg:max-h-[calc(100vh-5rem)] xl:max-h-none lg:overflow-y-auto xl:overflow-visible">
        <div
          className="
            container relative mx-auto
            px-4 md:px-6
            lg:px-8 xl:px-10
            flex flex-col
            lg:justify-start xl:justify-center
            h-full
          "
        >
          {/* ✅ Tout ce qui était en lg devient xl, et on crée un lg “moins gros” via gaps/paddings/largeurs */}
          <div className="grid xl:grid-cols-2 gap-4 md:gap-6 lg:gap-6 xl:gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-5 md:space-y-6 lg:space-y-6 xl:space-y-7"
            >
              <div className="space-y-2 md:space-y-3">
                {/* ✅ textes inchangés */}
                <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
                  Parlons de votre{" "}
                  <span className="bg-gradient-to-r from-[#F6C90E] to-[#E91E63] bg-clip-text text-transparent">
                    projet
                  </span>
                </h2>
                <p className="text-base md:text-lg lg:text-xl text-muted-foreground text-pretty">
                  Prêt à donner vie à vos idées ? Contactez-nous et discutons de votre projet ensemble.
                </p>
              </div>

              <div className="space-y-3 md:space-y-4 lg:mt-14">
                <div className="flex flex-row items-center gap-4 ">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="
                      flex items-center gap-4 flex-1
                      p-4
                      lg:p-3 xl:p-4
                      rounded-2xl bg-card/50 backdrop-blur-sm border border-border
                    "
                  >
                    <div className="w-11 h-11 lg:w-10 lg:h-10 xl:w-11 xl:h-11 rounded-xl bg-gradient-to-br from-[#4F83CC] to-[#E91E63] flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-white" />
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
                    className="
                      flex items-center gap-4 flex-1
                      p-4
                      lg:p-3 xl:p-4
                      rounded-2xl bg-card/50 backdrop-blur-sm border border-border 
                    "
                  >
                    <div className="w-11 h-11 lg:w-10 lg:h-10 xl:w-11 xl:h-11 rounded-xl bg-gradient-to-br from-[#E91E63] to-[#F6C90E] flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Téléphone</p>
                      <p className="text-foreground font-semibold">+886 9 12 04 50 76</p>
                    </div>
                  </motion.div>
                </div>
                <div className="flex flex-row items-center gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="
                      flex items-center gap-4 flex-1
                      p-4
                      lg:p-3 xl:p-4
                      rounded-2xl bg-card/50 backdrop-blur-sm border border-border
                    "
                  >
                    <div className="w-11 h-11 lg:w-10 lg:h-10 xl:w-11 xl:h-11 rounded-xl bg-gradient-to-br from-[#F6C90E] to-[#4F83CC] flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Adresse</p>
                      <p className="text-foreground font-semibold">55 Av. du Président Wilson, 94230 Cachan</p>
                    </div>
                  </motion.div>

                  <motion.a
                    href="/plaquette/plaquette2023.pdf"
                    download="EPF_Projets_Plaquette.pdf"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="
                      group relative overflow-hidden cursor-pointer flex-1
                      flex items-center gap-4
                      p-4
                      lg:p-3 xl:p-4
                      rounded-2xl
                      bg-gradient-to-br from-card/60 to-card/40 backdrop-blur-sm
                      border border-border hover:border-primary/50
                      transition-all duration-300
                      hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10
                    "
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />

                    <div className="w-11 h-11 lg:w-10 lg:h-10 xl:w-11 xl:h-11 rounded-xl bg-gradient-to-br from-[#4F83CC] via-[#E91E63] to-[#F6C90E] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 relative">
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4F83CC] via-[#E91E63] to-[#F6C90E] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
                      <Download className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-white relative z-10 group-hover:animate-bounce" />
                    </div>

                    <div className="flex-1">
                      <p className="text-muted-foreground text-base group-hover:text-foreground transition-colors">Plaquette</p>
                      <p className="text-foreground font-semibold group-hover:text-primary transition-colors">
                        Télécharger notre plaquette
                      </p>
                    </div>

                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Download className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </motion.a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="p-4 md:p-5 lg:p-5 xl:p-6 rounded-3xl bg-card/50 backdrop-blur-md border border-border shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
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
                      className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl h-12 lg:h-11 xl:h-12"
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
                      className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl h-12 lg:h-11 xl:h-12"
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
                      className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl h-12 lg:h-11 xl:h-12"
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
                      className="bg-background/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl min-h-32 lg:min-h-28 xl:min-h-32 resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-[#E91E63] to-[#F6C90E] text-white hover:opacity-90 rounded-xl h-12 lg:h-11 xl:h-12 font-semibold shadow-lg shadow-[#E91E63]/20 transition-all duration-300 hover:scale-105"
                  >
                    Envoyer le message
                    <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>

          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 md:mt-8  xl:mt-1 pt-4 md:pt-5 lg:pt-3 xl:pt-4 border-t border-border/50"
          >
            <div className="max-w-6xl mx-auto text-center space-y-3 md:space-y-4">
              <p className="text-sm opacity-60">© 2025 EPF Projets. Tous droits réservés.</p>
              <div className="flex justify-center gap-4 md:gap-6 text-xs md:text-sm opacity-60">
                <Link href="/legal" className="hover:text-primary transition-colors hover:opacity-100">
                  Mentions légales
                </Link>
              </div>
            </div>
          </motion.footer>
        </div>
      </div>

      {typeof window !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {notification.show && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed bottom-4 left-4 right-4 md:bottom-8 md:left-auto md:right-8 z-50 max-w-md md:mx-0 mx-auto"
              >
                <div
                  className={`relative overflow-hidden rounded-3xl backdrop-blur-2xl border-2 shadow-2xl ${
                    notification.type === "success"
                      ? "bg-gradient-to-br from-[#4F83CC]/95 to-[#4F83CC]/85 border-[#4F83CC]/30 shadow-[#4F83CC]/20"
                      : "bg-gradient-to-br from-[#E91E63]/95 to-[#E91E63]/85 border-[#E91E63]/30 shadow-[#E91E63]/20"
                  }`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />

                  <div className="relative p-6 flex items-start gap-4">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="flex-shrink-0"
                    >
                      {notification.type === "success" ? (
                        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                          <CheckCircle2 className="w-7 h-7 text-white" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                          <XCircle className="w-7 h-7 text-white" />
                        </div>
                      )}
                    </motion.div>

                    <div className="flex-1">
                      <motion.h4
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-bold text-white text-lg mb-1"
                      >
                        {notification.type === "success" ? "Message envoyé !" : "Erreur d'envoi"}
                      </motion.h4>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-white/90 text-sm leading-relaxed"
                      >
                        {notification.message}
                      </motion.p>
                    </div>

                    <button
                      onClick={() => setNotification((prev) => ({ ...prev, show: false }))}
                      className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
                    >
                      <XCircle className="w-4 h-4 text-white" />
                    </button>
                  </div>

                  <motion.div
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: 5, ease: "linear" }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 origin-left"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
