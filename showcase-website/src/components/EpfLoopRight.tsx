"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

/**
 * Shader "bokeh fluide" relaxant en bleu saphir/bleu clair.
 * - Couleurs calées sur ta DA
 * - Mouvement périodique (sin/cos) => boucle naturelle
 * - Masqué à droite via un mask dans le shader (uv.x)
 */
const frag = /* glsl */`
uniform float uTime;
uniform vec2  uRes;
uniform float uDarkSide; // proportion de la colonne gauche sombre (0..1)
varying vec2 vUv;

// palette bleus EPF Projets (ajuste si besoin)
vec3 col_bg_dark    = vec3(0.06, 0.08, 0.10); // fond sombre gauche
vec3 col_sapphire   = vec3(0.08, 0.22, 0.45); // bleu saphir
vec3 col_lightBlue  = vec3(0.30, 0.65, 0.95); // bleu clair accent

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

// halo/bokeh simple
float halo(vec2 uv, vec2 c, float r){
  float d = length(uv - c);
  float h = smoothstep(r, r*0.6, d);
  return 1.0 - h;
}

void main(){
  vec2 uv = vUv;

  // Split layout : gauche sombre, droite animée
  float split = uDarkSide;         // ex: 0.45 -> 45% gauche
  bool inRight = uv.x > split;

  // Base gradient
  vec3 base = mix(col_bg_dark, col_sapphire * 0.55, uv.y * 0.8);

  if (inRight) {
    // Re-normalise l'UV sur la partie droite
    float t = (uv.x - split) / (1.0 - split);
    vec2 ruv = vec2(t, uv.y);

    // Légère dérive de la “nappe”
    ruv.y += 0.02 * sin((ruv.x * 6.283) + uTime * 0.3);
    ruv.x += 0.01 * cos((ruv.y * 6.283) + uTime * 0.25);

    // Plusieurs halos en mouvement pseudo-aléatoire (bouclent grâce aux sin/cos)
    float b = 0.0;
    for (int i=0; i<6; i++){
      float fi = float(i);
      vec2 c = vec2(
        0.2 + 0.15*fi + 0.1*sin(uTime*0.4 + fi*1.7),
        0.2 + 0.13*fi + 0.1*cos(uTime*0.35 + fi*2.1)
      );
      float r = 0.22 - 0.02*fi;
      b += halo(ruv, fract(c), r);
    }
    b = smoothstep(0.0, 1.2, b) * 0.7;

    // Couleur finale sur la droite : mélange saphir + accents bleu clair
    vec3 rightCol = mix(col_sapphire, col_lightBlue, 0.35 + 0.35*sin(uTime*0.25));
    base = base + rightCol * b;
  }

  // Léger vignettage pour le premium
  float vig = smoothstep(0.0, 0.9, 1.0 - length(uv - 0.5) * 1.2);
  base *= mix(0.85, 1.0, vig);

  gl_FragColor = vec4(base, 1.0);
}`;

const vert = /* glsl */`
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

function Fullscreen() {
  const mat = useRef<THREE.ShaderMaterial>(null);

  useFrame((_, t) => {
    if (mat.current) mat.current.uniforms.uTime.value = t; // sin/cos => loop naturelle
  });

  return (
    <mesh scale={[2, 2, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        fragmentShader={frag}
        vertexShader={vert}
        uniforms={{
          uTime:     { value: 0 },
          uRes:      { value: new THREE.Vector2(1920,1080) },
          uDarkSide: { value: 0.45 }, // 45% gauche sombre (texte)
        }}
      />
    </mesh>
  );
}

export default function EpfLoopRight({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode; // boutons / CTA etc.
}) {
  return (
    <section className="relative h-[100dvh] overflow-hidden">
      {/* Canvas en fond */}
      <Canvas className="r3f-canvas" orthographic camera={{ position:[0,0,1], zoom:1 }}>
        <Fullscreen />
      </Canvas>

      {/* Overlay contenu (colonne gauche sombre grâce au shader) */}
      <div className="r3f-overlay h-full">
        <div className="mx-auto max-w-6xl h-full grid grid-cols-1 md:grid-cols-[1fr_1.1fr]">
          <div className="flex items-center px-6 md:px-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-muted-foreground max-w-prose">
                  {subtitle}
                </p>
              )}
              {children}
            </div>
          </div>
          {/* colonne droite : la loop occupe l’espace — rien à mettre ici */}
          <div className="hidden md:block" />
        </div>
      </div>
    </section>
  );
}
