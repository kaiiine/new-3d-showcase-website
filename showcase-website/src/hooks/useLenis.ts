// hooks/useLenisSnap.ts
"use client"

import { MutableRefObject, useEffect, useRef } from "react"
import Lenis from "@studio-freight/lenis"

type Options = {
  duration?: number
  wheelThreshold?: number
  idleDelay?: number
  headerOffset?: number
  cooldownMs?: number
  disableOnMobile?: boolean
  mobileQuery?: string
}

export function useLenis(
  wrapperRef: MutableRefObject<HTMLElement | null>,
  {
    duration = 1.4,
    wheelThreshold = 40,
    idleDelay = 200,
    headerOffset = 0,
    cooldownMs = 500,
    disableOnMobile = true,
    mobileQuery = "(pointer: coarse), (max-width: 768px)",
  }: Options = {}
) {
  const lenisRef = useRef<Lenis | null>(null)
  const sectionsRef = useRef<HTMLElement[]>([])
  const stateRef = useRef({
    snapping: false,
    gesturing: false,
    gestureStartIndex: 0,
    wheelDelta: 0,
    lastWheelTime: 0,
    lastSnapTime: 0,
    idleTimer: null as number | null,
  })

  useEffect(() => {
    if (typeof window === "undefined") return

    if (disableOnMobile && window.matchMedia(mobileQuery).matches) return

    const wrapper = wrapperRef.current
    if (!wrapper) return

    const content = wrapper.querySelector<HTMLElement>("#lenis-content")
    if (!content) return

    const lenis = new Lenis({ 
      wrapper, 
      content, 
      duration, 
      smoothWheel: true, 
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
      infinite: false,
    })
    lenisRef.current = lenis
    ;(window as Window & { __lenis?: Lenis }).__lenis = lenis

    sectionsRef.current = Array.from(content.querySelectorAll<HTMLElement>("[data-snap]"))

    const findClosestSection = (scrollY: number) => {
      return sectionsRef.current.reduce(
        (closest, section, idx) => {
          const dist = Math.abs(section.offsetTop - scrollY)
          return dist < closest.dist ? { idx, dist } : closest
        },
        { idx: 0, dist: Infinity }
      ).idx
    }

    const snapTo = (targetIdx: number) => {
      const now = performance.now()
      if (now - stateRef.current.lastSnapTime < cooldownMs) return
      
      stateRef.current.lastSnapTime = now
      stateRef.current.snapping = true

      const idx = Math.max(0, Math.min(sectionsRef.current.length - 1, targetIdx))
      
      const lenisInstance = lenisRef.current
      if (!lenisInstance) return

      lenisInstance.scrollTo(sectionsRef.current[idx], {
        duration,
        offset: -headerOffset,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        lock: true,
        force: true,
      })

      setTimeout(() => {
        stateRef.current.snapping = false
        stateRef.current.gesturing = false
        stateRef.current.wheelDelta = 0
      }, duration * 1000 + 200)
    }

    const onWheel = (e: WheelEvent) => {
      if (stateRef.current.snapping || !sectionsRef.current.length) return

      const state = stateRef.current
      state.lastWheelTime = performance.now()

      if (!state.gesturing) {
        state.gesturing = true
        state.gestureStartIndex = findClosestSection(lenis.scroll)
        state.wheelDelta = 0
      }

      state.wheelDelta += e.deltaY

      if (state.idleTimer) cancelAnimationFrame(state.idleTimer)

      const checkIdle = () => {
        const timeSinceWheel = performance.now() - state.lastWheelTime
        
        if (timeSinceWheel >= idleDelay) {
          const direction = Math.sign(state.wheelDelta)
          const shouldSnap = Math.abs(state.wheelDelta) >= wheelThreshold
          const targetIdx = shouldSnap 
            ? state.gestureStartIndex + direction 
            : findClosestSection(lenis.scroll)

          snapTo(targetIdx)
        } else {
          state.idleTimer = requestAnimationFrame(checkIdle)
        }
      }

      state.idleTimer = requestAnimationFrame(checkIdle)
    }

    wrapper.addEventListener("wheel", onWheel, { passive: true })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    let scrollStopTimer: number | null = null
    
    lenis.on("scroll", () => {
      if (!stateRef.current.snapping && !stateRef.current.gesturing) {
        if (scrollStopTimer) clearTimeout(scrollStopTimer)
        
        scrollStopTimer = window.setTimeout(() => {
          const lenisInstance = lenisRef.current
          if (!lenisInstance) return
          
          const closestIdx = findClosestSection(lenisInstance.scroll)
          const section = sectionsRef.current[closestIdx]
          const distance = Math.abs(section.offsetTop - lenisInstance.scroll)
          if (distance > 50) {
            snapTo(closestIdx)
          }
        }, 100)
      }
    })

    return () => {
      const idleTimer = stateRef.current.idleTimer
      
      wrapper.removeEventListener("wheel", onWheel)
      cancelAnimationFrame(rafId)
      if (idleTimer) cancelAnimationFrame(idleTimer)
      if (scrollStopTimer) clearTimeout(scrollStopTimer)
      lenis.destroy()
      if ((window as Window & { __lenis?: Lenis }).__lenis === lenis) {
        delete (window as Window & { __lenis?: Lenis }).__lenis
      }
      lenisRef.current = null
    }
  }, [wrapperRef, duration, wheelThreshold, idleDelay, headerOffset, cooldownMs, disableOnMobile, mobileQuery])

  return lenisRef
}
