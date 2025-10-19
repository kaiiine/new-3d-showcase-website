"use client";
import { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Group } from "three";

interface Logo3DProps {
  [key: string]: any;
}

export default function Logo3D(props: Logo3DProps) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF("/models/epf-projets-logo.glb"); // exporté à l'échelle correcte
  return <primitive ref={group} object={scene} {...props} />;
}

// optimisation du loader (Next.js/R3F va le mettre en cache)
useGLTF.preload("/models/epf-projets-logo.glb");
