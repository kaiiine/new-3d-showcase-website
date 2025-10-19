"use client";
import dynamic from "next/dynamic";
import { SiteHeader } from "@/components/site-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ContactBlock from "@/components/ContactBlock";
import HeroVideo from "@/components/HeroVideo";

const CanvasScene = dynamic(() => import("@/components/CanvaScene"), { ssr: false });

export default function Home() {
  return (
    <main className="relative">
      <SiteHeader />
            
      {/* Contenu défilable par-dessus le Canvas */}
      <div className="relative h-screen snap-y snap-mandatory overflow-scroll">{/* Permettre les clics */}
        <HeroVideo>
          <div className="text-left space-y-6 max-w-3xl justify-start">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight animate-fade-in-up text-white/90">
            <span className="text-primary">EPF</span> Projets
            </h1>
            <p className="text-2xl md:text-3xl opacity-80 max-w-2xl animate-fade-in-up animation-delay-200 text-white/80">
              Et si vos idées prenaient enfin vie ? <br /> Avec EPF Projets, donnez forme à vos ambitions grâce à une équipe d’ingénieurs passionnés qui concrétisent vos projets.
            </p>
            <div className="flex items-center justify-start gap-4 flex-wrap pt-4 animate-fade-in-up animation-delay-400">
              <Button size="lg" asChild className="btn-liquid">
                <a href="#services">Découvrir</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </div>
        </HeroVideo>
        {/* Section Services */}
        <section id="services" className="snap-center min-h-screen flex items-center justify-center px-4 py-20 bg-[#E91E63] opacity-55">
          <div className="max-w-6xl w-full space-y-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Nos Services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="backdrop-blur-lg border-2 hover:border-primary transition-all blur-[3%] bg-transparent">
                <CardHeader>
                  <CardTitle className="text-2xl">🎨 Branding</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="opacity-80">Identités visuelles fortes et mémorables</p>
                  <ul className="space-y-2 text-sm opacity-70">
                    <li>• Logo et charte graphique</li>
                    <li>• Design system complet</li>
                    <li>• Guidelines de marque</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="blur-[3%] bg-transparent backdrop-blur-lg border-2 hover:border-primary transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl">✨ Vitrine 3D</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="opacity-80">Expériences web immersives</p>
                  <ul className="space-y-2 text-sm opacity-70">
                    <li>• Three.js & React Three Fiber</li>
                    <li>• Animations scroll fluides</li>
                    <li>• WebGL optimisé</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="blur-[3%] bg-transparent backdrop-blur-lg border-2 hover:border-primary transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl">🚀 Perf & SEO</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="opacity-80">Rapide, accessible, indexable</p>
                  <ul className="space-y-2 text-sm opacity-70">
                    <li>• Optimisation des performances</li>
                    <li>• SEO technique avancé</li>
                    <li>• Accessibilité WCAG</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Section Processus */}
        <section className="snap-center min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Notre Processus</h2>
            <Card className="bg-background/80 backdrop-blur-lg">
              <CardContent className="p-8 space-y-8">
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-primary">1. 🔍 Découverte</h3>
                  <p className="opacity-80">Nous analysons vos besoins, votre vision et vos objectifs business pour créer une stratégie sur mesure.</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-primary">2. 🎨 Conception</h3>
                  <p className="opacity-80">Design moderne et prototypage interactif pour valider chaque détail avant le développement.</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-primary">3. 💻 Développement</h3>
                  <p className="opacity-80">Code propre, performant et évolutif avec les dernières technologies web.</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-primary">4. 🚀 Lancement</h3>
                  <p className="opacity-80">Déploiement optimisé et suivi de performance pour garantir le succès.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Section Technologies */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-6xl w-full space-y-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Stack Technique</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: "Next.js", desc: "React Framework", icon: "⚡" },
                { name: "Three.js", desc: "WebGL 3D", icon: "🎮" },
                { name: "TypeScript", desc: "Type Safety", icon: "📘" },
                { name: "Tailwind", desc: "Styling", icon: "🎨" },
                { name: "Framer Motion", desc: "Animations", icon: "✨" },
                { name: "Vercel", desc: "Hosting", icon: "▲" },
                { name: "Prisma", desc: "Database", icon: "🗄️" },
                { name: "tRPC", desc: "API", icon: "🔌" }
              ].map((tech, i) => (
                <Card key={i} className="bg-background/80 backdrop-blur-lg text-center p-6 hover:scale-105 transition-transform">
                  <CardContent className="p-0 space-y-2">
                    <div className="text-4xl">{tech.icon}</div>
                    <h3 className="font-bold text-lg">{tech.name}</h3>
                    <p className="text-sm opacity-70">{tech.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Section Références */}
        <section id="works" className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-6xl w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Nos Réalisations</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-background/80 backdrop-blur-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5" />
                <CardHeader>
                  <CardTitle>Projet Portfolio 3D</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="opacity-80 mb-4">Site vitrine immersif avec animations Three.js</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="text-xs px-2 py-1 bg-primary/20 rounded">Next.js</span>
                    <span className="text-xs px-2 py-1 bg-primary/20 rounded">Three.js</span>
                    <span className="text-xs px-2 py-1 bg-primary/20 rounded">GSAP</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-background/80 backdrop-blur-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-blue-500/20 to-blue-500/5" />
                <CardHeader>
                  <CardTitle>E-commerce Premium</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="opacity-80 mb-4">Boutique en ligne haute performance</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="text-xs px-2 py-1 bg-primary/20 rounded">Next.js</span>
                    <span className="text-xs px-2 py-1 bg-primary/20 rounded">Stripe</span>
                    <span className="text-xs px-2 py-1 bg-primary/20 rounded">Prisma</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Section Valeurs */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Nos Valeurs</h2>
            <Card className="bg-background/80 backdrop-blur-lg">
              <CardContent className="p-8 space-y-6">
                <div className="flex gap-4 items-start">
                  <span className="text-3xl">✨</span>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Innovation</h3>
                    <p className="opacity-80">Toujours à la pointe des tendances et technologies web</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="text-3xl">🎯</span>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Performance</h3>
                    <p className="opacity-80">Vitesse et optimisation maximales pour chaque projet</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="text-3xl">🎨</span>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Design</h3>
                    <p className="opacity-80">Esthétique moderne et expérience utilisateur fluide</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="text-3xl">🤝</span>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Collaboration</h3>
                    <p className="opacity-80">À l'écoute de vos besoins pour un résultat parfait</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Section Contact */}
        <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl w-full space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Prêt à démarrer ?</h2>
              <p className="text-xl opacity-80">
                Transformons votre vision en une expérience web inoubliable
              </p>
            </div>
            <ContactBlock />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-border/50 bg-background/50 backdrop-blur">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <p className="opacity-60">© 2025 Studio Ultra Design. Tous droits réservés.</p>
            <div className="flex justify-center gap-6 text-sm opacity-60">
              <a href="#" className="hover:text-primary transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-primary transition-colors">CGV</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
