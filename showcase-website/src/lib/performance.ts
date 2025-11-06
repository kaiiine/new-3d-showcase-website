/**
 * Performance utilities for mobile optimization
 */

export const isMobileDevice = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia("(max-width: 768px) or (pointer: coarse)").matches
}

export const isLowEndDevice = () => {
  if (typeof navigator === 'undefined') return false
  
  const hardwareConcurrency = navigator.hardwareConcurrency || 4
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4
  
  // Considéré comme low-end si moins de 4 cores ou moins de 4GB RAM
  return hardwareConcurrency < 4 || deviceMemory < 4
}

export const getOptimalDPR = () => {
  if (typeof window === 'undefined') return 1
  
  const dpr = window.devicePixelRatio || 1
  const mobile = isMobileDevice()
  const lowEnd = isLowEndDevice()
  
  if (lowEnd || mobile) return Math.min(dpr, 1)
  return Math.min(dpr, 2)
}

export const shouldUseReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const getCanvasPerformanceSettings = () => {
  const mobile = isMobileDevice()
  const lowEnd = isLowEndDevice()
  
  return {
    shadows: !mobile && !lowEnd,
    antialias: !mobile && !lowEnd,
    dpr: getOptimalDPR(),
    powerPreference: mobile ? 'default' : 'high-performance' as const,
  }
}
