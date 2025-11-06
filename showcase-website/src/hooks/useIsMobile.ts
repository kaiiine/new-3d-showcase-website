/**
 * Hook React pour détecter si l'appareil est mobile
 * Utilise matchMedia pour détecter les touch devices
 */

import { useEffect, useState } from 'react'

export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const touchDevice = window.matchMedia('(pointer: coarse)').matches
      const smallScreen = window.innerWidth < breakpoint
      setIsMobile(touchDevice || smallScreen)
    }

    // Check initial
    checkMobile()

    // Listen for changes
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const touchQuery = window.matchMedia('(pointer: coarse)')
    
    const handler = () => checkMobile()
    
    mediaQuery.addEventListener('change', handler)
    touchQuery.addEventListener('change', handler)
    window.addEventListener('resize', handler)

    return () => {
      mediaQuery.removeEventListener('change', handler)
      touchQuery.removeEventListener('change', handler)
      window.removeEventListener('resize', handler)
    }
  }, [breakpoint])

  return isMobile
}
