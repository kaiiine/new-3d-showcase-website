"use client";

import { useEffect, useRef } from "react";

type Options = {
  disableOnMobile?: boolean;
  mobileQuery?: string; // ex: "(pointer: coarse)" ou "(max-width: 768px)"
};

export function useNestedScroll(
  { disableOnMobile = true, mobileQuery = "(pointer: coarse), (max-width: 768px)" }: Options = {}
) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // ✅ Désactiver complètement sur mobile
    if (disableOnMobile && window.matchMedia(mobileQuery).matches) return;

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

      if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
        if (timeSinceLastScroll > 100 || allowParentScroll) {
          allowParentScroll = true;
          return;
        } else {
          e.stopPropagation();
          e.preventDefault();
        }
      } else {
        allowParentScroll = false;
        e.stopPropagation();
      }

      lastScrollTime = currentTime;

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        allowParentScroll = false;
      }, 200);
    };

    section.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      section.removeEventListener("wheel", handleWheel);
      clearTimeout(scrollTimeout);
    };
  }, [disableOnMobile, mobileQuery]);

  return sectionRef;
}
