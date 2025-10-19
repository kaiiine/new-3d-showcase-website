"use client";
import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import Logo3D from "./Logo3D";
import { Canvas } from "@react-three/fiber";
import { Group, Vector3, MathUtils, CatmullRomCurve3, TubeGeometry, Quaternion } from "three";

function LogoOnString() {
  const logoRef = useRef<Group>(null);
  const cameraRef = useRef<any>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const rotationY = useRef(0); // Compteur de rotation sur Y

  // Définis une "corde" (courbe) que le logo va suivre.
  const curve = useMemo(() => {
    // Points (x, y, z) : commence en haut à droite, puis descend avec le fil
    const pts = [];
    const turns = 8;     // nombre de ondulations
    const length = 20;   // longueur de la descente
    for (let i = 0; i <= 200; i++) {
      const t = i / 200;
      const y = MathUtils.lerp(-2, -length, t);  // Commence à -2
      // Position X : reste au centre pendant 15% du scroll, puis ondule
      const x = t < 0.15 ? 1 : Math.sin(t * Math.PI * turns) * 1.5;
      const z = t < 0.15 ? 0 : Math.cos(t * Math.PI * turns) * 0.8;
      pts.push(new Vector3(x, y, z));
    }
    return new CatmullRomCurve3(pts);
  }, []);

  // Tube discret pour visualiser le "fil" (optionnel / très fin)
  const tubeGeom = useMemo(() => new TubeGeometry(curve, 300, 0.01, 8, false), [curve]);

  // Écoute le scroll de la page réelle
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state, delta) => {
    // Utilise le scroll réel de la page
    const t = MathUtils.clamp(scrollProgress, 0, 1);
    const pos = curve.getPointAt(t);
    const tang = curve.getTangentAt(t);
    if (logoRef.current) {
      logoRef.current.position.copy(pos);
      
      // Orientation : au début (t < 0.15), garder face à la caméra
      // Après, aligner le long de la tangente
      if (t >= 0.25) {
        const up = new Vector3(0, 1, 0);
        const quat = new Quaternion().setFromUnitVectors(up, tang.clone().normalize());
        logoRef.current.quaternion.slerp(quat, 0.2);
        logoRef.current.rotation.y += delta * 1.5;
      } else {
        // Logo de face avec rotation diagonale
        // D'après vos tests : x=0 = horizontal, x=π/2 = vertical profil
        // Donc pour le voir de face il faut Y et ensuite rotation Z
        logoRef.current.rotation.x = 0;  // Le mettre debout/de face       
        logoRef.current.rotation.z = Math.PI / 2;  // Rotation diagonale 45° (ajustez + ou - selon besoin)
        logoRef.current.rotation.y += delta * 1;
      }
      
      // Taille progressive : moyen au début (0.5), petit à la fin (0.15)
      const baseScale = MathUtils.lerp(0.5, 0.15, t);
      const s = baseScale + Math.sin(state.clock.elapsedTime * 2) * 0.01;
      logoRef.current.scale.setScalar(s);
      
      state.camera.position.y = MathUtils.lerp(
          state.camera.position.y,
          pos.y,
          0.1
        );
    }
  });

  return (
    <>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial metalness={0.6} roughness={0.2} color="#888" />
      </mesh>

      <group ref={logoRef}>
        <Logo3D />
      </group>
    </>
  );
}







export default function CanvasScene() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 5, pointerEvents: 'none' }}>
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 10], fov: 50 }}>
        {/* Lumières essentielles */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />

        
        
        <LogoOnString />
      </Canvas>
    </div>
  );
}
