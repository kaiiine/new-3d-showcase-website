// components/ModernBg.jsx
export default function ModernBg({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        "--c1": "#7d1b3d",
        "--c2": "#816a13",
      } as React.CSSProperties} // 👈 important pour TypeScript
    >
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, var(--c1) 48%, var(--c2) 52%)",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none mix-blend-soft-light opacity-60"
        style={{
          background:
            "radial-gradient(60rem 60rem at 20% 25%, #ffffff40 0%, transparent 60%), radial-gradient(50rem 50rem at 80% 85%, #00000030 0%, transparent 60%)",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
          backgroundSize: "200px 200px",
        }}
      />

      <div className="relative">{children}</div>
    </div>
  );
}
