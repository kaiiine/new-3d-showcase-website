"use client"

import { useEffect, useRef } from "react"

type Options = {
  disableOnMobile?: boolean
  mobileQuery?: string
}

export function useNested({
  disableOnMobile = true,
  mobileQuery = "(pointer: coarse), (max-width: 768px)",
}: Options = {}) {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (disableOnMobile && window.matchMedia(mobileQuery).matches) return

    const section = sectionRef.current
    if (!section) return

    const state = { allowParent: false, lastScrollTime: 0, timeout: null as NodeJS.Timeout | null }

    const handleWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = section
      const now = Date.now()

      const isAtEdge =
        (scrollTop <= 2 && e.deltaY < 0) || (scrollHeight - clientHeight - scrollTop <= 2 && e.deltaY > 0)

      if (isAtEdge) {
        if (now - state.lastScrollTime > 100 || state.allowParent) {
          state.allowParent = true
          return
        }
        e.preventDefault()
      }

      e.stopPropagation()
      state.lastScrollTime = now
      state.allowParent = false

      if (state.timeout) clearTimeout(state.timeout)
      state.timeout = setTimeout(() => (state.allowParent = false), 200)
    }

    section.addEventListener("wheel", handleWheel, { passive: false })

    return () => {
      section.removeEventListener("wheel", handleWheel)
      if (state.timeout) clearTimeout(state.timeout)
    }
  }, [disableOnMobile, mobileQuery])

  return sectionRef
}
