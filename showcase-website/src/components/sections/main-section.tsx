"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { useMobile } from "@/hooks/useMobile"
import { Canvas } from "@react-three/fiber"
import { useGLTF, Environment, OrbitControls, PerspectiveCamera } from "@react-three/drei"
import * as THREE from "three"
import { motion } from "framer-motion"
import { Logo3D } from "@/components/Logo3D"

useGLTF.preload("/models/epf-projets-logo.glb")

export default function Main() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)
  const isMobile = useMobile()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    if (!isMobile) {
      const handleMouseMove = (e: MouseEvent) => {
        setMousePosition({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        })
      }
      const handleScroll = () => {
        setScrollY(window.scrollY)
      }
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("scroll", handleScroll)
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("scroll", handleScroll)
      }
    }
  }, [isMobile])
  
  useEffect(() => {
    if (!isMobile) {
      useGLTF.preload("/models/epf-projets-logo.glb")
    }
  }, [isMobile])

  return (
    <section data-snap id="hero" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">

      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--accent) / 0.1) 1px, transparent 1px),
                           linear-gradient(to bottom, hsl(var(--accent) / 0.1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          transform: isMobile ? 'none' : `translateY(${scrollY * 0.3}px)`,
        }}
      />

      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl lg:animate-float"
        style={!isMobile ? { transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)` } : undefined}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl md:animate-float"
        style={!isMobile ? {
          animationDelay: "2s",
          transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
        } : { animationDelay: "2s" }}
      />
      {!isMobile && (
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-chart-1/15 rounded-full blur-3xl animate-float"
          style={{
            animationDelay: "4s",
            transform: `translate(${mousePosition.x * 40}px, ${mousePosition.y * 40}px)`,
          }}
        />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {isMobile ? (
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-sm aspect-square -mt-8"
            >
              <div className="absolute inset-0 bg-gradient-radial from-accent/30 via-primary/20 to-transparent blur-2xl animate-pulse" />
              <Canvas
                shadows
                className="!absolute !inset-0"
                gl={{
                  antialias: true,
                  alpha: true,
                  outputColorSpace: THREE.SRGBColorSpace,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.1,
                }}
              >
                <PerspectiveCamera makeDefault fov={45} position={[0, 0, 8]} />
                <ambientLight intensity={0.4} />
                <spotLight
                  position={[0, 6, 6]}
                  angle={0.4}
                  penumbra={0.6}
                  intensity={1.8}
                  castShadow
                  color="#ffffff"
                  shadow-mapSize-width={1024}
                  shadow-mapSize-height={1024}
                />
                <Environment preset="city" environmentIntensity={0.5} />
                <Logo3D />
                <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.1} autoRotate autoRotateSpeed={2} />
              </Canvas>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center space-y-3 px-4"
            >
              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-tight">
                <span className="block">EPF</span>
                <span className="block">Projets</span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md mx-auto">
                Transformez vos idées en réalité avec expertise et innovation
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col w-full max-w-sm gap-2.5 px-4"
            >
              <Button  
                size="lg" 
                className="rounded-full bg-accent hover:bg-accent/90 text-sm px-6 group w-full h-10"
                onClick={() => scrollToSection('expertise')}
              >
                Découvrir nos services
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full text-sm px-6 bg-transparent backdrop-blur-sm w-full h-10"
                onClick={() => scrollToSection('portfolio')}
              >
                Voir nos réalisations
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center gap-4 md:gap-6 pt-2"
            >
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-accent">300+</div>
                <div className="text-[10px] md:text-xs text-muted-foreground">Projets</div>
              </div>
              <div className="w-px h-8 md:h-10 bg-border" />
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-chart-2">9.7/10</div>
                <div className="text-[10px] md:text-xs text-muted-foreground">Note</div>
              </div>
              <div className="w-px h-8 md:h-10 bg-border" />
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-chart-1">18+</div>
                <div className="text-[10px] md:text-xs text-muted-foreground">Ans</div>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-12 items-center pl-20">
            <div
              className="space-y-8"
              style={{
                transform: `translateX(${scrollY * -0.1}px)`,
                transition: "transform 0.1s ease-out",
              }}
            >
              <motion.h1
                  initial={false}
                  transition={{ duration: 0.9, delay: 0.05, ease: "easeOut" }}
                  className="text-5xl lg:text-7xl xl:text-8xl font-bold tracking-tight"
                >
                  <span>
                    EPF
                  </span>
                  <br />
                  <span>
                    Projets
                  </span>
                </motion.h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                Transformez vos idées en réalité avec une expertise qui allie créativité, innovation et excellence
                technique. Parce que votre projet mérite le meilleur.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="rounded-full bg-accent hover:bg-accent/90 text-sm md:text-base px-6 md:px-8 group h-10 md:h-11"
                  onClick={() => scrollToSection('expertise')}
                >
                  Découvrir nos services
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full text-sm md:text-base px-6 md:px-8 bg-transparent backdrop-blur-sm border-border hover:bg-accent/10 hover:border-accent hover:text-accent transition-all h-10 md:h-11"
                  onClick={() => scrollToSection('portfolio')}
                >
                  Voir nos réalisations
                </Button>
              </div>

              <div className="flex items-center gap-6 md:gap-8 pt-3">
                <div className="group cursor-pointer">
                  <div className="text-2xl md:text-3xl font-bold text-accent group-hover:scale-110 transition-transform">300+</div>
                  <div className="text-xs md:text-sm text-muted-foreground">Projets réalisés</div>
                </div>
                <div className="w-px h-10 md:h-12 bg-border" />
                <div className="group cursor-pointer">
                  <div className="text-2xl md:text-3xl font-bold text-chart-2 group-hover:scale-110 transition-transform">9.7/10</div>
                  <div className="text-xs md:text-sm text-muted-foreground">Note moyenne</div>
                </div>
                <div className="w-px h-10 md:h-12 bg-border" />
                <div className="group cursor-pointer">
                  <div className="text-2xl md:text-3xl font-bold text-chart-1 group-hover:scale-110 transition-transform">18+</div>
                  <div className="text-xs md:text-sm text-muted-foreground">Années d&apos;expérience</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-radial from-accent/30 via-primary/20 to-transparent blur-3xl animate-pulse" />
                <Canvas
                  shadows
                  className="!absolute !inset-0"
                  gl={{
                    antialias: true,
                    alpha: true,
                    outputColorSpace: THREE.SRGBColorSpace,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.1,
                  }}
                >
                  <PerspectiveCamera makeDefault fov={45} position={[0, 0, 8]} />
                  <ambientLight intensity={0.3} />
                  <spotLight
                    position={[0, 6, 6]}
                    angle={0.4}
                    penumbra={0.6}
                    intensity={2}
                    castShadow
                    color="#ffffff"
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                  />
                  <Environment preset="city" environmentIntensity={0.6} />
                  <Logo3D />
                  <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.1} />
                </Canvas>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
