"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

// Données des entreprises partenaires
const partners = [
  { name: "Apple", logo: "🍎", description: "Innovation & Design" },
  { name: "Google", logo: "🔍", description: "Search & Cloud" },
  { name: "Microsoft", logo: "⊞", description: "Software & Cloud" },
  { name: "Amazon", logo: "📦", description: "E-commerce & AWS" },
  { name: "Meta", logo: "👤", description: "Social Media" },
  { name: "Netflix", logo: "📺", description: "Streaming Platform" },
  { name: "Tesla", logo: "⚡", description: "Electric Vehicles" },
  { name: "Nike", logo: "✓", description: "Sportswear Brand" },
];

export default function HeroScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const motionProgress = useMotionValue(0);

  useEffect(() => {
    let animationFrameId: number;
    
    const handleScroll = () => {
      animationFrameId = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        const scrollableHeight = rect.height - windowHeight;
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
        
        motionProgress.set(progress);
      });
    };

    const lenisContainer = document.querySelector('.lenis');
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    lenisContainer?.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      lenisContainer?.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [motionProgress]);

  // Timing ajusté pour que le titre reste visible beaucoup plus longtemps
  const backgroundOpacity = useTransform(motionProgress, [0, 0.3], [1, 0]);
  const textScale = useTransform(motionProgress, [0.1, 0.25, 0.7], [1, 1.1, 1.1]);
  const textOpacity = useTransform(motionProgress, [0.1, 0.2, 0.65, 0.75], [0, 1, 1, 0]);
  const maskScale = useTransform(motionProgress, [0.7, 0.85], [0, 15]);
  const contentOpacity = useTransform(motionProgress, [0.85, 0.95], [0, 1]);
  const contentY = useTransform(motionProgress, [0.85, 0.95], [100, 0]);

  return (
    <>
      {/* Section 1: Animation de révélation (pas de data-snap) */}
      <section 
        ref={containerRef} 
        className="relative h-[300vh] bg-black"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          
          <motion.div
            style={{ opacity: backgroundOpacity }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
              <div className="absolute inset-0 opacity-40">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
              </div>
            </div>
          </motion.div>

          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <motion.div
              style={{ 
                scale: textScale,
                opacity: textOpacity,
              }}
              className="relative px-6"
            >
              <h2 className="text-[8vw] md:text-[6vw] font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 text-center whitespace-nowrap">
                Ils nous font confiance
              </h2>
              
              <motion.div
                style={{ scale: maskScale }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 blur-2xl"></div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            style={{ opacity: contentOpacity }}
            className="absolute inset-0 z-20 bg-black"
          />
        </div>
      </section>

      {/* Section 2: Contenu final avec les cartes (avec data-snap) */}
      <section 
        data-snap
        className="relative min-h-screen bg-black py-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Titre de la section */}
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Ils nous font confiance
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto"
          >
            Des entreprises leaders dans leur domaine qui nous font confiance pour transformer leurs idées en réalité
          </motion.p>

          {/* Grille de cartes des partenaires */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
                  transition: { duration: 0.2 }
                }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 cursor-pointer"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  {/* Logo/Emoji */}
                  <div className="text-6xl mb-2">
                    {partner.logo}
                  </div>
                  
                  {/* Nom de l'entreprise */}
                  <h4 className="text-2xl font-bold text-white">
                    {partner.name}
                  </h4>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-400">
                    {partner.description}
                  </p>
                  
                  {/* Badge de confiance */}
                  <div className="mt-auto pt-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      ✓ Partenaire vérifié
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Statistiques */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                100+
              </div>
              <div className="text-gray-400 text-sm md:text-base">Clients satisfaits</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-gray-400 text-sm md:text-base">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent mb-2">
                98%
              </div>
              <div className="text-gray-400 text-sm md:text-base">Satisfaction client</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <div className="text-gray-400 text-sm md:text-base">Support disponible</div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
