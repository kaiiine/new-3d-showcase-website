"use client";

import { useEffect, useRef } from "react";

type Options = {
  disableOnMobile?: boolean;
  mobileQuery?: string;
  edgeEpsilonPx?: number;
  armWindowMs?: number;
};

export function useNested({
  disableOnMobile = true,
  mobileQuery = "(pointer: coarse), (max-width: 768px)",

  edgeEpsilonPx = 0,   
  armWindowMs = 900,    
}: Options = {}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (disableOnMobile && window.matchMedia(mobileQuery).matches) return;

    const el = sectionRef.current;
    if (!el) return;

    el.setAttribute("data-nested-scroll", "true");

    let armedDir: -1 | 1 | 0 = 0;
    let armedAt = 0;

    const isAtTop = () => el.scrollTop <= edgeEpsilonPx;

    const isAtBottom = () => {
      const bottom = Math.ceil(el.scrollTop + el.clientHeight);
      const height = Math.floor(el.scrollHeight);
      return bottom >= height - edgeEpsilonPx;
    };

    const resetArm = () => {
      armedDir = 0;
      armedAt = 0;
    };

    const onScroll = () => {
      if (!isAtTop() && !isAtBottom()) resetArm();
    };

    const onWheel = (e: WheelEvent) => {
      const dir = Math.sign(e.deltaY);
      if (dir === 0) return;

      const goingUp = dir < 0;
      const goingDown = dir > 0;

      const atTop = isAtTop();
      const atBottom = isAtBottom();

      if (!(atTop || atBottom)) {
        resetArm();
        e.stopPropagation();
        return;
      }

      if ((atTop && goingDown) || (atBottom && goingUp)) {
        resetArm();
        e.stopPropagation();
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const wantArmDir: -1 | 1 = goingUp ? -1 : 1;
      const now = performance.now();

      const stillValid = armedDir === wantArmDir && now - armedAt <= armWindowMs;

      if (!stillValid) {
        armedDir = wantArmDir;
        armedAt = now;
        return;
      }

      resetArm();

      window.dispatchEvent(
        new CustomEvent("lenis:nested-edge", {
          detail: { direction: wantArmDir },
        })
      );
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      el.removeAttribute("data-nested-scroll");
    };
  }, [disableOnMobile, mobileQuery, edgeEpsilonPx, armWindowMs]);

  return sectionRef;
}
