"use client"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";


export default function PartnerSection() {
    const data= [
      { 
        title: "🎨 Branding & Identité", 
        description: "Création d'identités visuelles uniques qui marquent les esprits et renforcent votre image de marque auprès de votre audience." 
      },
        { 
          title: "💻 Développement Web", 
          description: "Sites web modernes et performants, conçus avec les dernières technologies pour offrir une expérience utilisateur exceptionnelle." 
        },
        { 
          title: "📱 Applications Mobile", 
          description: "Applications mobiles innovantes et intuitives, développées pour iOS et Android avec un focus sur l'ergonomie et la performance." 
    
        },
        { 
          title: "🚀 Stratégie Digitale", 
          description: "Accompagnement stratégique pour développer votre présence en ligne et atteindre vos objectifs business grâce au digital." 
    
        }
      ];

    return(
        <motion.section
          data-snap
          id="services"
          className="relative h-screen flex items-center px-4 py-20 overflow-hidden
                    gradient-pink-yellow"
          initial="initial"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          {/* --- Rideau qui s’ouvre vers le haut --- */}
          <motion.div
            variants={{
              initial: { y: "0%" },
              show: {
                y: "-100%",
                transition: { duration: 1.5, ease: [0.83, 0, 0.17, 1] },
              },
            }}
            className="pointer-events-none absolute inset-0 z-10 bg-black/75"
            style={{ willChange: "transform" }}
          />

          {/* --- Contenu : container avec delayChildren=1s après le rideau --- */}
          <motion.div
            variants={{
              initial: {},
              show: { transition: { delayChildren: 1.0, staggerChildren: 0.18 } }, // 1s puis cascade
            }}
            className="relative z-0 max-w-6xl w-full flex flex-col px-6 md:px-20 py-20 space-y-12"
          >
            {/* Titre (apparaît en premier) */}
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-left mb-12 text-white"
              variants={{
                initial: { opacity: 0, y: 40, filter: "blur(6px)" },
                show:    { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } },
              }}
            >
              Faisons Connaissance
            </motion.h2>

            {/* Cards (apparaissent ensuite, une par une) */}
            <div className="flex flex-wrap gap-6">
              {data.map((expertise, index) => (
                <motion.div
                  key={index}
                  variants={{
                    initial: { opacity: 0, y: 80, scale: 0.96 },
                    show: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.8, ease: "easeOut" },
                    },
                  }}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-0.75rem)]"
                  style={{
                    transform: `translateY(${index * 40}px)`, // disposition en escalier
                  }}
                >
                  <Card className="relative bg-white/10 text-white backdrop-blur-xl border border-white/20 shadow-xl
                                  before:absolute before:inset-0 before:bg-white/10 before:rounded-2xl before:pointer-events-none
                                  transition-transform duration-500 ease-out hover:scale-[1.05]">
                    <CardHeader>
                      <CardTitle className="text-2xl">{expertise.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="opacity-90">{expertise.description}</CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>
        
    )
}