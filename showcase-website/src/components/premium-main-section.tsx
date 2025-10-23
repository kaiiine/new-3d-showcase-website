"use client"

import { Canvas } from "@react-three/fiber"
import { Environment, OrbitControls, Float, Center, Bounds, useGLTF, PerspectiveCamera } from "@react-three/drei"
import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import * as THREE from "three"

/* -------------------------------------------------------------------------- */
/*                                   Logo 3D                                  */
/* -------------------------------------------------------------------------- */
function Logo3D() {
  const { scene } = useGLTF("/models/epf-projets-logo.glb")
  const groupRef = useRef<THREE.Group>(null)

  // Rotation lente du logo
  useEffect(() => {
    let raf: number
    const loop = () => {
      if (groupRef.current) groupRef.current.rotation.y += 0.002
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])

  // Amélioration du matériau
  useEffect(() => {
  scene.traverse((child: any) => {
    if (child.isMesh && child.material?.isMeshStandardMaterial) {
      child.castShadow = true
      child.receiveShadow = true
      child.material = child.material.clone()       // ← clone pour ne pas casser les maps
      // peaufine sans écraser la couleur/les textures :
      child.material.metalness = child.material.metalness ?? 0.6
      child.material.roughness = child.material.roughness ?? 0.35
      // NE PAS définir emissive / color ici
    }
  })
}, [scene])


  return (
    <group ref={groupRef}>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.4}>
        <Center>
          <primitive object={scene} scale={0.7} rotation={[-Math.PI / 2, 0, 0]} />
        </Center>
      </Float>
    </group>
  )
}

useGLTF.preload("/models/epf-projets-logo.glb")

/* -------------------------------------------------------------------------- */
/*                                   SCÈNE                                    */
/* -------------------------------------------------------------------------- */
function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault fov={45} position={[0, 0, 8]} near={0.01} far={1000} />
      <ambientLight intensity={0.35} />
      <spotLight
        position={[0, 6, 6]}
        angle={0.5}
        penumbra={0.6}
        intensity={2}
        castShadow
        color="#ffffff"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0001}
      />
      <pointLight position={[-6, 4, 4]} intensity={0.5} color="#ffffff" />
      <Environment preset="city" environmentIntensity={0.6} />   {/* + reflets propres */}

      {/* évite le refit pendant les petits changements de layout */}
      <Bounds margin={1.2} observe={false}>
        <Logo3D />
      </Bounds>

      {/* désactive le zoom à la molette */}
      <OrbitControls makeDefault enableDamping dampingFactor={0.08} enableZoom={false} enablePan={false} />
    </>
  )
}


/* -------------------------------------------------------------------------- */
/*                           SECTION PRINCIPALE                               */
/* -------------------------------------------------------------------------- */
export default function PremiumMainSection() {
  const [showText, setShowText] = useState(false)

  // Timeline d’intro : logo seul → décale à droite → texte fade-in
  useEffect(() => {
    // petite pause (logo seul centré), puis on révèle le texte
    const t = setTimeout(() => setShowText(true), 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <section data-snap className="relative min-h-screen w-full bg-black overflow-hidden">
      {/* Fond */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-6 lg:px-12 w-full">
          {/* ⬇️ layout = magie : le repositionnement du logo est animé */}
          <motion.div
            layout
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={
              showText
                ? "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
                : "grid grid-cols-1 place-items-center"
            }
          >
            {/* Logo container (centre → colonne de droite) */}
            <motion.div
              layout
              className={
                showText
                  ? "relative h-[520px] lg:h-[640px] order-2 lg:order-2 w-full flex items-center justify-center"
                  : "relative h-[520px] lg:h-[640px] order-1 w-full max-w-5xl flex items-center justify-center"
              }
            >
              <div className="absolute inset-0 bg-gradient-radial from-[#f5f5dc]/20 via-transparent to-transparent blur-3xl" />
              <Canvas
                className="!absolute !inset-0"
                shadows
                gl={{
                  antialias: true,
                  alpha: true,
                  outputColorSpace: THREE.SRGBColorSpace,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.15,
                }}
              >
                <Scene />
              </Canvas>
            </motion.div>

            {/* Bloc texte (apparaît en douceur quand showText = true) */}
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={
                showText
                  ? "order-1 lg:order-1 space-y-6 lg:space-y-8"
                  : "pointer-events-none opacity-0 h-0 overflow-hidden"
              }
            >
              <motion.h1
                initial={false}
                animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 20 }}
                transition={{ duration: 0.9, delay: 0.05, ease: "easeOut" }}
                className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight"
              >
                <span className="bg-gradient-to-r from-[#f5f5dc] via-white to-[#f5f5dc] bg-clip-text text-transparent">
                  EPF
                </span>
                <br />
                <span className="bg-gradient-to-r from-white via-[#f5f5dc] to-white bg-clip-text text-transparent">
                  Projets
                </span>
              </motion.h1>

              <motion.p
                initial={false}
                animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 12 }}
                transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
                className="text-lg md:text-xl lg:text-2xl text-gray-300 font-light leading-relaxed max-w-xl"
              >
                Transformez vos idées en réalité avec une expertise qui allie créativité,
                innovation et excellence technique. Parce que votre projet mérite le meilleur.
              </motion.p>

              <motion.div
                initial={false}
                animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 10 }}
                transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
                className="pt-4"
              >
                <button className="group relative px-8 py-4 bg-white text-black font-semibold text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105">
                  <span className="relative z-10">Découvrir nos services</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#f5f5dc] to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60 pointer-events-none" />
    </section>
  )
}
