"use client"
import { Scene } from "@/components/Scene"
import { SiteHeader } from "@/components/site-header"

export default function IT() {
  return (
    <main className="overflow-y-auto scroll-smooth">
      <SiteHeader />
      <Scene />

      {/* SECTION 1 — HERO (centré) */}
      <section id="section-1" className="h-screen flex items-end justify-center relative">
        <div className="text-center mb-16 z-10 max-w-5xl px-6">
          <h1 className="text-6xl md:text-8xl font-medium mb-6">
            Notre expertise en IT
          </h1>
          <p className="text-2xl md:text-4xl font-light text-gray-400">
            Nous concevons des solutions numériques élégantes et fiables — interfaces,
            plateformes et applications — pour créer de la valeur mesurable.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <a href="/contact" className="rounded-2xl px-6 py-3 bg-white/10 hover:bg-white/20 transition">
              Discuter de votre besoin
            </a>
            <a href="/realisations" className="rounded-2xl px-6 py-3 border border-white/15 hover:bg-white/5 transition">
              Voir nos réalisations
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-white/60">
            <span><b className="text-white">300+</b> projets</span>
            <span><b className="text-white">9.7/10</b> de satisfaction</span>
            <span><b className="text-white">18+</b> ans d’expérience</span>
          </div>
        </div>
      </section>

      {/* SECTION 2 — OFFRES (texte à gauche) */}
      <section id="section-2" className="h-screen flex items-center justify-start relative">
        <div className="z-10 mb-24 md:mb-0 px-6 md:px-12 max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-white/50 mb-3">Ce que nous réalisons</p>
          <h2 className="text-5xl md:text-6xl font-medium mb-6">
            Du concept<br/>à l’outil prêt à l’emploi
          </h2>
          <ul className="space-y-4 text-lg md:text-xl text-white/80">
            <li>
              <span className="text-white font-medium">Interfaces & expériences</span> — identité forte,
              micro-interactions maîtrisées, contenus clairs.
            </li>
            <li>
              <span className="text-white font-medium">Applications & plateformes</span> — web, mobiles ou desktop,
              adaptées à vos usages et à vos équipes. 
            </li>
            <li>
              <span className="text-white font-medium">Intégrations & données</span> — API, automatisations,
              tableaux de bord. 
            </li>
          </ul>

          <div className="mt-8">
            <a href="/realisations" className="text-white/80 hover:text-white underline underline-offset-4">
              Voir des cas concrets →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3 — POURQUOI NOUS (texte à droite) */}
      <section id="section-3" className="h-screen flex items-center justify-end relative">
        <div className="z-10 mb-24 md:mb-0 px-6 md:px-12 max-w-4xl text-right">
          <p className="text-sm uppercase tracking-widest text-white/50 mb-3">Ce qui nous distingue</p>
          <h2 className="text-5xl md:text-6xl font-medium mb-6">
            Précision d’ingénieurs,<br/>sens du détail
          </h2>
          <ul className="space-y-3 text-lg md:text-xl text-white/80">
            <li><span className="text-white font-medium">Design premium</span> et système de composants cohérent.</li>
            <li><span className="text-white font-medium">Performance</span> et <span className="text-white font-medium">référencement</span> travaillés dès la conception.</li>
            <li><span className="text-white font-medium">Sécurité & conformité</span> (bonnes pratiques, protection des données).</li>
            <li><span className="text-white font-medium">Transparence</span> : démos régulières, jalons clairs, chiffrages maîtrisés.</li>
            <li><span className="text-white font-medium">Adaptabilité</span> : frameworks, CMS, ou solutions hybrides selon vos contraintes.</li>
          </ul>

          <p className="mt-6 text-sm text-white/60">
            Vous voyez le produit grandir chaque semaine.
          </p>
        </div>
      </section>

      {/* SECTION 4 — MÉTHODE + PROOFS + CTA (centré) */}
      <section id="section-4" className="min-h-screen flex items-center justify-center relative">
        <div className="z-10 px-6 w-full max-w-6xl">
          <div className="mx-auto text-center max-w-3xl">
            <p className="text-sm uppercase tracking-widest text-white/50 mb-3">Notre approche</p>
            <h2 className="text-5xl md:text-6xl font-medium mb-6">Un cadre clair, des résultats concrets</h2>

            <ol className="grid grid-cols-1 md:grid-cols-5 gap-3 text-white/80">
              {[
                "Découverte — objectifs, utilisateurs, priorités",
                "Conception — parcours, maquettes, prototypes",
                "Réalisation — développement et intégrations",
                "Qualité — tests, performance, accessibilité",
                "Mise en service — formation, suivi, évolutions",
              ].map((step, i) => (
                <li key={i} className="rounded-2xl border border-white/10 p-4 backdrop-blur">
                  <span className="text-sm text-white/50">Étape {i + 1}</span><br />{step}
                </li>
              ))}
            </ol>

            <p className="mt-4 text-sm text-white/60">
              Délais adaptés au périmètre. Notre promesse : visibilité, régularité, qualité.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "+62% de leads générés (ex. projet B2B)",
                "−40% de temps administratif (ex. automatisations)",
                "NPS 74 sur portail client (ex. service en ligne)",
              ].map((k, i) => (
                <div key={i} className="rounded-2xl border border-white/10 p-6 text-2xl text-center">{k}</div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3 justify-center">
              <a href="/contact" className="rounded-2xl px-6 py-3 bg-white/10 hover:bg-white/20 transition">
                Parler à un chef de projet
              </a>
              <a href="/contact" className="rounded-2xl px-6 py-3 border border-white/15 hover:bg-white/5 transition">
                Planifier 30 min
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
