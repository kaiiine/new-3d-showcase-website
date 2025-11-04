"use client"
import { Canvas } from "@react-three/fiber"
import { MacBook } from "@/components/Macbook"
import { OrbitControls } from "@react-three/drei"

export function Scene() {
    return(
        <div className="fixed inset-0">
            <Canvas camera={{position: [0, 0, 5], fov: 60}}>
                <MacBook />
                <directionalLight intensity={3} position={[1,2,3]} />
            </Canvas>
        </div>
    )
}