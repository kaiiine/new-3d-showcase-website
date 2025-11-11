import { useEffect, useRef } from "react"
import { useGLTF, Float, Center } from "@react-three/drei"
import * as THREE from "three"

export function Logo3D() {
  const { scene } = useGLTF("/models/epf-projets-logo.glb")
  const groupRef = useRef<THREE.Group>(null)

  useEffect(() => {
    let raf: number
    const animate = () => {
      if (groupRef.current) groupRef.current.rotation.y += 0.003
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(raf)
  }, [])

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
    <group ref={groupRef} scale={[0.7, 0.7, 0.7]}>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.4}>
        <Center>
          <primitive object={scene} rotation={[-Math.PI / 2, 0, 0]} />
        </Center>
      </Float>
    </group>
  )
}
