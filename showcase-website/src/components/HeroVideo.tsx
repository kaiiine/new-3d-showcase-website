// components/HeroVideo.tsx
"use client";
export default function HeroVideo({ children }: { children?: React.ReactNode }) {
  return (
    <section className="relative snap-center h-[100dvh] overflow-hidden min-h-screen flex items-center justify-start px-4 md:px-12">
      <video
        className="absolute inset-0 h-full w-full object-cover justify-end opacity-50 blur-[1px]"
        style={{ zIndex: 1, transform: 'scale(1.2)' }}
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      {/* voile dégradé pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background/80" style={{ zIndex: 2 }} />
      <div className="relative h-full grid place-items-center text-center px-6" style={{ zIndex: 10, pointerEvents: 'auto' }}>
        {children}
      </div>
    </section>
  );
}
