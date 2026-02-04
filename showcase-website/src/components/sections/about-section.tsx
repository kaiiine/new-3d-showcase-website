"use client"
import { motion } from "framer-motion"
import { AnimatedCounter} from "@/components/animatedCounter"


export default function AboutSection() {
  return (
    <section id="about-us" data-snap className="relative lg:min-h-screen pt-20 lg:pt-32 pb-14 md:pb-18 lg:pb-20 flex items-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">

      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4F83CC15_1px,transparent_1px),linear-gradient(to_bottom,#4F83CC15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4F83CC]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#E91E63]/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-14 space-y-2.5 md:space-y-3.5"
        >
          <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold mb-5 md:mb-6 bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent px-4">
            Faisons connaissance
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-4xl mx-auto px-4"
          >
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed mb-3 md:mb-5">
              Nous sommes <span className="font-bold text-primary">EPF Projets</span>, la Junior-Entreprise de l&apos;EPF
              École d&apos;Ingénieur.e.s à Cachan.
            </p>
            <p className="text-base md:text-base lg:text-lg text-muted-foreground/80 leading-relaxed">
              Depuis <span className="font-semibold text-foreground">2006</span>, nous réalisons des missions dans
              divers domaines. Le conseil d&apos;administration, composé d&apos;élèves en master, œuvre avec les membres pour
              votre satisfaction.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-7 max-w-6xl mx-auto mb-10 md:mb-14 lg:mb-16">
          <AnimatedCounter value={9.7} label="Note moyenne attribuée par nos clients" suffix="/10" decimals={1} />
          <AnimatedCounter value={300} label="Projets réalisés avec succès" suffix="+" />
          <AnimatedCounter value={1000} label="Intervenants potentiels qualifiés" suffix="+" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          <div className="text-center p-5 md:p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/10 hover:border-primary/30 transition-all duration-300 group">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1.5 group-hover:scale-110 transition-transform duration-300">
              18+
            </div>
            <div className="text-[10px] md:text-xs text-muted-foreground">Années d&apos;expérience</div>
          </div>

          <div className="text-center p-4 md:p-5 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent border border-accent/10 hover:border-accent/30 transition-all duration-300 group">
            <div className="text-2xl md:text-3xl font-bold text-accent mb-1.5 group-hover:scale-110 transition-transform duration-300">
              50+
            </div>
            <div className="text-[10px] md:text-xs text-muted-foreground">Membres actifs</div>
          </div>

          <div className="text-center p-4 md:p-5 rounded-2xl bg-gradient-to-br from-secondary/5 to-transparent border border-secondary/10 hover:border-secondary/30 transition-all duration-300 group">
            <div className="text-2xl md:text-3xl font-bold text-[#4CAF50] mb-1.5 group-hover:scale-110 transition-transform duration-300">
              15+
            </div>
            <div className="text-[10px] md:text-xs text-muted-foreground">Domaines d&apos;expertise</div>
          </div>

          <div className="text-center p-4 md:p-5 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/10 hover:border-primary/30 transition-all duration-300 group">
            <div className="text-2xl md:text-3xl font-bold text-primary mb-1.5 group-hover:scale-110 transition-transform duration-300">
              98%
            </div>
            <div className="text-[10px] md:text-xs text-muted-foreground">Taux de satisfaction</div>
          </div>
        </motion.div>

        <motion.div
          className="absolute top-20 right-10 w-2 h-2 bg-accent rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-3 h-3 bg-secondary rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>
    </section>
  )
}
