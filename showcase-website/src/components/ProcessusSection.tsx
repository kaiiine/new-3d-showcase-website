"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function ProcessusSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Suit le scroll dans cette section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Transforme scrollYProgress (0-1) en pourcentage pour la barre
  const progressWidth = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);
  
  const steps = [
    {
      number: 1,
      emoji: "🔍",
      title: "Découverte",
      description: "Nous analysons vos besoins, votre vision et vos objectifs business pour créer une stratégie sur mesure."
    },
    {
      number: 2,
      emoji: "🎨",
      title: "Conception",
      description: "Design moderne et prototypage interactif pour valider chaque détail avant le développement."
    },
    {
      number: 3,
      emoji: "💻",
      title: "Développement",
      description: "Code propre, performant et évolutif avec les dernières technologies web."
    },
    {
      number: 4,
      emoji: "🚀",
      title: "Lancement",
      description: "Déploiement optimisé et suivi de performance pour garantir le succès."
    }
  ];

  return (
    <div ref={sectionRef} className="max-w-4xl w-full">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Notre Processus</h2>
      
      <Card className="bg-background/80 backdrop-blur-lg">
        <CardContent className="p-8">
          {/* Barre de progression */}
          <div className="relative mb-12">
            <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#E91E63] via-purple-500 to-[#E91E63] rounded-full"
                style={{ width: progressWidth }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <motion.div
              className="absolute -top-8 text-sm font-medium text-primary"
              style={{ 
                left: progressWidth,
                x: "-50%"
              }}
            >
              {/* Pourcentage qui suit la barre */}
            </motion.div>
          </div>

          {/* Étapes */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                className="space-y-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{step.emoji}</span>
                  <h3 className="text-2xl font-semibold text-primary">
                    {step.number}. {step.title}
                  </h3>
                </div>
                <p className="opacity-80 pl-12">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
