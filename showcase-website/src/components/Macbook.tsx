import { useGLTF } from "@react-three/drei"
import * as THREE from "three"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { useEffect, useRef } from "react"
 
gsap.registerPlugin(ScrollTrigger)

export function MacBook() {
    const topModel = useGLTF("/models/laptop-top.glb")
    const bottomModel = useGLTF("/models/laptop-bottom.glb")
    const groupRef = useRef<THREE.Group>(null)
    const topRef = useRef<THREE.Group>(null)
    const bottomRef = useRef<THREE.Group>(null)

    useEffect(() => {
        if(!groupRef.current || !topRef.current || !bottomRef.current) return;
    
        gsap.timeline({
            scrollTrigger: {
                trigger: "#section-2",
                start: "top bottom",
                end: "top top",
                scrub: 1.5,
            }
        })
        .to(
            groupRef.current.rotation,
            {
                x:0,
                ease: 'power1.inOut'
            }
        )
        .to(
            groupRef.current.rotation, 
            {
                y: 5*Math.PI/6,
                ease: "power1.inOut"
            },
            ">"
        )
        .to(
            groupRef.current.position,
            {
                x: 0.4,
                y:-0.9,
                ease: "power1.inOut",
            },
            "<"
        )
        .to(
            groupRef.current.scale,
            {
                x: 0.8,
                y: 0.8,
                z: 0.8,
                ease: "power1.inOut"
            },
            "<"
        )
        .to(
            topRef.current.rotation,
            {
                x: Math.PI/2,
                ease: "power1.inOut",
            },
            ">"
        )

        gsap.timeline({
        scrollTrigger: {
            trigger: "#section-3",
            start: "top bottom",
            end: "middle top",
            scrub: true,
        }
        })
        .to(
            groupRef.current.rotation, 
            {
            y: Math.PI + 0.9,
            ease: "power1.inOut",   
            }
        )
        .to(
            groupRef.current.position,
            {
                x: -5,
                y: -1.5,
                ease: "power1.inOut",
            },
            "<"
        )
        .to(
            groupRef.current.scale,
            {
                x: 1.1,
                y: 1.1,
                z: 1.1,
                ease: "power1.inOut"
            },
            "<"
        )
    }, []);

    


    return(
        <group ref={groupRef} rotation={[Math.PI/2, 0, 0]} position={[2.7, -1.3, 0]} scale={1.4} >
            <mesh ref={topRef}>
                <primitive object={topModel.nodes.Top} />
            </mesh>

            <mesh>
                <primitive ref={bottomRef} object={bottomModel.nodes.Bottom} />
            </mesh>
        </group>
    )
}