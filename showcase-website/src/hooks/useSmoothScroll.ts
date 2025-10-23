"use client";

import { useEffect } from "react";

export function useSmoothScroll() {
  useEffect(() => {
    // Fonction pour scroller vers une section
    const scrollToSection = (targetId: string) => {
      const target = document.querySelector(targetId);
      if (!target) return;

      const targetElement = target as HTMLElement;
      const lenisContainer = document.querySelector('.lenis') as HTMLElement;
      
      if (lenisContainer) {
        // Calculer la position de l'élément par rapport au container Lenis
        const targetTop = targetElement.offsetTop;
        
        // Scroller vers la position avec une animation smooth
        lenisContainer.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
      } else {
        // Fallback pour les navigateurs sans Lenis
        targetElement.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    // Intercepter tous les clics sur les liens d'ancrage
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
          e.preventDefault();
          scrollToSection(href);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);
}
