// hooks/useLenisSnap.ts
"use client"

import { MutableRefObject, useEffect, useRef } from "react"
import Lenis from "@studio-freight/lenis"

type Options = {
  duration?: number
  wheelThreshold?: number   // px cumulés minimum du geste
  idleDelay?: number        // ms sans wheel pour conclure le geste
  headerOffset?: number     // si header sticky
  cooldownMs?: number       // anti double-snap

  /**
   * Désactiver automatiquement Lenis sur mobile (par défaut: true)
   * Si tu veux forcer l’activation partout: disableOnMobile: false
   */
  disableOnMobile?: boolean

  /**
   * Media query utilisée pour détecter le “mobile”
   * Par défaut: "(pointer: coarse), (max-width: 768px)"
   */
  mobileQuery?: string
}

/**
 * Hook Lenis + snap par section (éléments portant [data-snap]).
 * - Auto OFF sur mobile par défaut (scroll natif)
 * - Zéro mismatch SSR: aucune lecture de window pendant le render
 */
export function useLenisSnap(
  wrapperRef: MutableRefObject<HTMLElement | null>,
  {
    duration = 1.0,
    wheelThreshold = 80,
    idleDelay = 120,
    headerOffset = 0,
    cooldownMs = 260,
    disableOnMobile = true,
    mobileQuery = "(pointer: coarse), (max-width: 768px)",
  }: Options = {}
) {
  const lenisRef = useRef<Lenis | null>(null)
  const sectionsRef = useRef<HTMLElement[]>([])

  const activeIndexRef = useRef(0)            // index “officiel”, mis à jour hors geste/snap
  const snappingRef = useRef(false)           // on est en scrollTo
  const gestureRef = useRef(false)            // un geste est en cours
  const gestureStartIndexRef = useRef(0)      // index gelé au début du geste
  const startScrollRef = useRef(0)            // scroll au début du geste
  const idleTimerRef = useRef<number | null>(null)
  const lastSnapTimeRef = useRef(0)

  useEffect(() => {
    // SSR safe
    if (typeof window === "undefined") return

    // Auto OFF sur mobile
    if (disableOnMobile) {
      try {
        const mq = window.matchMedia(mobileQuery)
        if (mq.matches) return // ← on ne monte pas Lenis : scroll natif
      } catch {
        // en cas d’environnement exotique: on continue et on monte Lenis
      }
    }

    const wrapper = wrapperRef.current
    if (!wrapper) return

    const content = wrapper.querySelector<HTMLElement>("#lenis-content")
    if (!content) return

    // 1) Init Lenis
    const lenis = new Lenis({
      wrapper,
      content,
      duration,
      smoothWheel: true,
      wheelMultiplier: 1,
    })
    lenisRef.current = lenis
    ;(window as any).__lenis = lenis // pratique pour debug / scrollTo externe

    // 2) Sections à snapper
    const sections = Array.from(content.querySelectorAll<HTMLElement>("[data-snap]"))
    sectionsRef.current = sections

    // 3) Mise à jour de l'index actif (seulement hors snap ET hors geste)
    const setActiveFromScroll = () => {
      if (snappingRef.current || gestureRef.current) return
      const y = lenis.scroll
      let bestIdx = 0
      let bestDist = Infinity
      for (let i = 0; i < sections.length; i++) {
        const d = Math.abs(sections[i].offsetTop - y)
        if (d < bestDist) { bestDist = d; bestIdx = i }
      }
      activeIndexRef.current = bestIdx
    }
    setActiveFromScroll()
    lenis.on("scroll", setActiveFromScroll)

    // 4) Snap contrôlé (±1 depuis l’index gelé)
    const snapToIndex = (targetIdx: number) => {
      const now = performance.now()
      if (now - lastSnapTimeRef.current < cooldownMs) return
      lastSnapTimeRef.current = now

      const list = sectionsRef.current
      if (!list.length) return

      const clamped = Math.max(0, Math.min(list.length - 1, targetIdx))

      snappingRef.current = true
      activeIndexRef.current = clamped

      lenis.scrollTo(list[clamped], {
        duration,
        offset: -headerOffset,
        easing: (t: number) => 1 - Math.pow(1 - t, 3), // easeOutCubic
      })

      window.setTimeout(() => {
        snappingRef.current = false
        gestureRef.current = false
      }, duration * 1000 + 100)
    }

    // 5) Wheel → une décision par geste
    const onWheel = () => {
      if (snappingRef.current || !sectionsRef.current.length) return

      // Début de geste : on “gèle” l’index de départ et la position
      if (!gestureRef.current) {
        gestureRef.current = true
        gestureStartIndexRef.current = activeIndexRef.current
        startScrollRef.current = lenis.scroll
      }

      // Relance/repousse la détection de fin de geste
      if (idleTimerRef.current) cancelAnimationFrame(idleTimerRef.current)
      const start = performance.now()
      const loop = (t: number) => {
        if (t - start >= idleDelay) {
          const delta = lenis.scroll - startScrollRef.current
          if (Math.abs(delta) >= wheelThreshold) {
            const dir = Math.sign(delta) // +1 vers le bas, -1 vers le haut
            const next = gestureStartIndexRef.current + dir
            snapToIndex(next)           // ← toujours ±1 section
          } else {
            // pas assez de déplacement → on annule proprement le geste
            gestureRef.current = false
          }
        } else {
          idleTimerRef.current = requestAnimationFrame(loop)
        }
      }
      idleTimerRef.current = requestAnimationFrame(loop)
    }

    // IMPORTANT : écouter le wrapper (pas window)
    wrapper.addEventListener("wheel", onWheel, { passive: true })

    // 6) RAF Lenis
    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      wrapper.removeEventListener("wheel", onWheel)
      cancelAnimationFrame(rafId)
      if (idleTimerRef.current) cancelAnimationFrame(idleTimerRef.current)
      lenis.destroy()
      if ((window as any).__lenis === lenis) {
        delete (window as any).__lenis
      }
      lenisRef.current = null
    }
  }, [
    wrapperRef,
    duration,
    wheelThreshold,
    idleDelay,
    headerOffset,
    cooldownMs,
    disableOnMobile,
    mobileQuery,
  ])

  return lenisRef
}
