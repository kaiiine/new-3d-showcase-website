// components/FlipCalendarTitle.tsx
"use client";

import { motion } from "framer-motion";

type Props = {
  text: string;
  className?: string;         // pour ta taille/couleur de texte
  delay?: number;             // délai avant de démarrer (s)
  stagger?: number;           // temps entre lettres (s)
};

export default function FlipCalendarTitle({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
}: Props) {
  // on garde les espaces
  const chars = [...text];

  return (
    <div
      className={`relative inline-flex flex-wrap gap-1`}
      style={{ perspective: 800 }} // important pour le flip 3D
      aria-label={text}
    >
      {chars.map((ch, i) => {
        const isSpace = ch === " ";
        if (isSpace) return <span key={i} style={{ width: "0.4ch" }} />;

        return (
          <motion.span
            key={i}
            initial={{ rotateX: 90, y: 8, opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            transition={{
              delay: delay + i * stagger,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1], // easeOutBack doux
            }}
            className="inline-block"
            style={{ transformOrigin: "top center" }}
          >
            {/* Plaquette style “page de calendrier” minimaliste */}
            <span
              className="
                inline-flex items-center justify-center
                px-1.5 md:px-2
                rounded-md
                border border-white/10
                bg-white/5 dark:bg-white/5
                shadow-[0_8px_20px_rgba(0,0,0,0.25)]
                backdrop-blur-[2px]
              "
            >
              <span className={className}>{ch}</span>
            </span>
          </motion.span>
        );
      })}
    </div>
  );
}
