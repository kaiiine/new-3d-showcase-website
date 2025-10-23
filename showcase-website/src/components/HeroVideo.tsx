// components/HeroVideo.tsx
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroVideo({ children }: { children?: React.ReactNode }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Effet parallax sur la vidéo
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6]);

  return (
    <section
      data-snap
      ref={ref}
      className="relative h-screen overflow-hidden flex items-center justify-start px-6 md:px-16"
    >
      {/* Vidéo de fond avec effet de déplacement */}
      <motion.video
        className="absolute inset-0 h-full w-full object-cover"
        style={{ y, opacity, scale: 1.2 }}
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dégradé d’assombrissement */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent_70%)] animate-pulse-slow z-10" />

      {/* Contenu */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-20 max-w-4xl text-left space-y-6"
      >
        {children}
      </motion.div>
    </section>
  );
}
