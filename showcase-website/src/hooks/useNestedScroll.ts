import { useEffect, useRef } from 'react';

export function useNestedScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let scrollTimeout: NodeJS.Timeout;
    let allowParentScroll = false;
    let lastScrollTime = 0;

    const handleWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = section;
      const currentTime = Date.now();
      const timeSinceLastScroll = currentTime - lastScrollTime;
      
      const isAtTop = scrollTop <= 2;
      const isAtBottom = scrollHeight - clientHeight - scrollTop <= 2;

      // Si on est aux extrémités
      if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
        // Si ça fait plus de 100ms depuis le dernier scroll, autoriser le passage
        if (timeSinceLastScroll > 100 || allowParentScroll) {
          allowParentScroll = true;
          // Laisser passer l'événement au parent
          return;
        } else {
          // Bloquer momentanément pour éviter le passage immédiat
          e.stopPropagation();
          e.preventDefault();
        }
      } else {
        // On scroll à l'intérieur de la section
        allowParentScroll = false;
        e.stopPropagation();
      }

      lastScrollTime = currentTime;

      // Reset du flag après un court délai
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        allowParentScroll = false;
      }, 200);
    };

    section.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      section.removeEventListener('wheel', handleWheel);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return sectionRef;
}
