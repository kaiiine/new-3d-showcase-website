"use client";

import { MutableRefObject, useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";

type Options = {
  duration?: number;
  headerOffset?: number;
  cooldownMs?: number;
  disableOnMobile?: boolean;
  mobileQuery?: string;
  nestedSelector?: string;
  minDeltaToSnapPx?: number;
};

export function useLenis(
  wrapperRef: MutableRefObject<HTMLElement | null>,
  {
    duration = 1.2,
    headerOffset = 0,
    cooldownMs = 900,
    disableOnMobile = true,
    mobileQuery = "(pointer: coarse), (max-width: 768px)",
    nestedSelector = '[data-nested-scroll="true"]',
    minDeltaToSnapPx = 8,
  }: Options = {}
) {
  const lenisRef = useRef<Lenis | null>(null);
  const sectionsRef = useRef<HTMLElement[]>([]);
  const isSnappingRef = useRef(false);
  const currentIndexRef = useRef(0);

  const snapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (disableOnMobile && window.matchMedia(mobileQuery).matches) return;

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const content = wrapper.querySelector<HTMLElement>("#lenis-content");
    if (!content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      duration,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    sectionsRef.current = Array.from(
      content.querySelectorAll<HTMLElement>("[data-snap]")
    );

    const clampIndex = (i: number) =>
      Math.max(0, Math.min(sectionsRef.current.length - 1, i));

    const findClosestIndex = () => {
      let closest = 0;
      let minDist = Infinity;

      for (let i = 0; i < sectionsRef.current.length; i++) {
        const section = sectionsRef.current[i];
        const dist = Math.abs(section.offsetTop - lenis.scroll);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
      return closest;
    };

    const snapTo = (index: number) => {
      if (isSnappingRef.current) return;
      if (!sectionsRef.current.length) return;

      const clamped = clampIndex(index);
      const target = sectionsRef.current[clamped];
      if (!target) return;

      const dist = Math.abs(target.offsetTop - lenis.scroll);
      if (dist <= minDeltaToSnapPx) {
        currentIndexRef.current = clamped;
        return;
      }

      isSnappingRef.current = true;
      currentIndexRef.current = clamped;

      lenis.scrollTo(target, {
        duration,
        offset: -headerOffset,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        lock: true,
        force: true,
      });

      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => {
        isSnappingRef.current = false;
      }, cooldownMs);
    };

    const isFromNested = (target: EventTarget | null) => {
      if (!nestedSelector) return false;
      const el = target as HTMLElement | null;
      return !!el?.closest?.(nestedSelector);
    };

    const onWheel = (e: WheelEvent) => {
      if (isSnappingRef.current) return;

      if (isFromNested(e.target)) return;

      const direction = Math.sign(e.deltaY);
      if (direction === 0) return;

      currentIndexRef.current = findClosestIndex();
      snapTo(currentIndexRef.current + direction);
    };

    const onNestedEdge = (ev: Event) => {
      if (isSnappingRef.current) return;

      const e = ev as CustomEvent<{ direction: 1 | -1 }>;
      const dir = e.detail?.direction;
      if (dir !== 1 && dir !== -1) return;

      currentIndexRef.current = findClosestIndex();
      snapTo(currentIndexRef.current + dir);
    };

    wrapper.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("lenis:nested-edge", onNestedEdge);

    const onLenisScroll = () => {
      if (!isSnappingRef.current) {
        currentIndexRef.current = findClosestIndex();
      }
    };
    lenis.on("scroll", onLenisScroll);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      wrapper.removeEventListener("wheel", onWheel);
      window.removeEventListener("lenis:nested-edge", onNestedEdge);

      lenis.off?.("scroll", onLenisScroll as any);

      cancelAnimationFrame(rafId);
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);

      lenis.destroy();
      lenisRef.current = null;

      const w = window as Window & { __lenis?: Lenis };
      if (w.__lenis === lenis) delete w.__lenis;
    };
  }, [
    wrapperRef,
    duration,
    headerOffset,
    cooldownMs,
    disableOnMobile,
    mobileQuery,
    nestedSelector,
    minDeltaToSnapPx,
  ]);

  return lenisRef;
}
