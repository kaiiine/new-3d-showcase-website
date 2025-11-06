"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { useGLTF, Environment, Float, Center, OrbitControls, PerspectiveCamera } from "@react-three/drei"
import * as THREE from "three"
import { motion } from "framer-motion"

/* -------------------------------------------------------------------------- */
/*                               Logo 3D EPF                                  */
/* -------------------------------------------------------------------------- */
function Logo3D({ isMobile }: { isMobile: boolean }) {
  const { scene } = useGLTF("/models/epf-projets-logo.glb")
  const groupRef = useRef<THREE.Group>(null)

  // Rotation douce du logo (désactivée sur mobile)
  useEffect(() => {
    if (isMobile) return
    let raf: number
    const animate = () => {
      if (groupRef.current) groupRef.current.rotation.y += 0.003
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(raf)
  }, [isMobile])

  // Ajuste matériaux sans écraser les couleurs du modèle
  useEffect(() => {
    scene.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        child.castShadow = true
        child.receiveShadow = true
        child.material = child.material.clone()
        child.material.metalness = child.material.metalness ?? 0.6
        child.material.roughness = child.material.roughness ?? 0.35
      }
    })
  }, [scene])

  return (
    <group ref={groupRef} scale={isMobile ? [0.5, 0.5, 0.5] : [0.7, 0.7, 0.7]}>
      {isMobile ? (
        <Center>
          <primitive object={scene} rotation={[-Math.PI / 2, 0, 0]} />
        </Center>
      ) : (
        <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.4}>
          <Center>
            <primitive object={scene} rotation={[-Math.PI / 2, 0, 0]} />
          </Center>
        </Float>
      )}
    </group>
  )
}

useGLTF.preload("/models/epf-projets-logo.glb")

export default function Main({ isMobile }: { isMobile?: boolean }) {
  const isMobileDevice = isMobile ?? false
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    // Désactive les animations sur mobile
    if (isMobileDevice) return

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
  }, [isMobileDevice])

  return (
    <section data-snap id="hero" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">

      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--accent) / 0.1) 1px, transparent 1px),
                           linear-gradient(to bottom, hsl(var(--accent) / 0.1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      />

      {!isMobileDevice && (
        <>
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"
            style={{ transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)` }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"
            style={{
              animationDelay: "2s",
              transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-chart-1/15 rounded-full blur-3xl animate-float"
            style={{
              animationDelay: "4s",
              transform: `translate(${mousePosition.x * 40}px, ${mousePosition.y * 40}px)`,
            }}
          />
        </>
      )}

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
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
                className="text-4xl md:text-5xl lg:text-8xl xl:text-9xl font-bold tracking-tight"
              >
                <span>
                  EPF
                </span>
                <br />
                <span>
                  Projets
                </span>
              </motion.h1>

            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-pretty">
              Transformez vos idées en réalité avec une expertise qui allie créativité, innovation et excellence
              technique. Parce que votre projet mérite le meilleur.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full bg-accent hover:bg-accent/90 text-lg px-8 group">
                Découvrir nos services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full text-lg px-8 bg-transparent backdrop-blur-sm">
                Voir nos réalisations
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="group cursor-pointer">
                <div className="text-3xl font-bold text-accent group-hover:scale-110 transition-transform">300+</div>
                <div className="text-sm text-muted-foreground">Projets réalisés</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="group cursor-pointer">
                <div className="text-3xl font-bold text-chart-2 group-hover:scale-110 transition-transform">9.7/10</div>
                <div className="text-sm text-muted-foreground">Note moyenne</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="group cursor-pointer">
                <div className="text-3xl font-bold text-chart-1 group-hover:scale-110 transition-transform">18+</div>
                <div className="text-sm text-muted-foreground">Années d&apos;expérience</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              <div className="absolute inset-0 bg-gradient-radial from-accent/30 via-primary/20 to-transparent blur-3xl animate-pulse" />
              <Canvas
                shadows={!isMobileDevice}
                className="!absolute !inset-0"
                dpr={isMobileDevice ? [1, 1] : [1, 2]}
                performance={{ min: 0.5 }}
                gl={{
                  antialias: !isMobileDevice,
                  alpha: true,
                  powerPreference: "high-performance",
                  outputColorSpace: THREE.SRGBColorSpace,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.1,
                }}
              >
                <PerspectiveCamera makeDefault fov={45} position={[0, 0, 8]} />
                <ambientLight intensity={0.3} />
                {!isMobileDevice ? (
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
                ) : (
                  <directionalLight position={[0, 6, 6]} intensity={1.5} />
                )}
                <Environment preset="city" environmentIntensity={0.6} />
                <Logo3D isMobile={isMobileDevice} />
                {!isMobileDevice && (
                  <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.1} />
                )}
              </Canvas>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
