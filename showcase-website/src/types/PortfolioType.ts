export interface Project {
  slug: string
  title: string
  category: string
  image: string
  gradient: string
  description: string
  longDescription: string
  client: string
  year: string
  duration: string
  technologies: string[]
  challenges: string[]
  solutions: string[]
  results: string[]
  gallery: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

export const project: Project[] = [
  {
    slug: "etude-marche-mobilite",
    title: "Étude de Marché - Mobilité Urbaine",
    category: "Étude de Marché",
    image: "/modern-ecommerce-platform.png",
    gradient: "from-[#4F83CC] to-[#E91E63]",
    description: "Analyse approfondie du marché de la mobilité urbaine en France",
    longDescription:
      "Étude complète du marché de la mobilité urbaine incluant analyse concurrentielle, segmentation client, tendances émergentes et recommandations stratégiques. Enquêtes terrain auprès de 2000+ utilisateurs.",
    client: "UrbanMove",
    year: "2024",
    duration: "3 mois",
    technologies: ["SPSS", "Excel", "Power BI", "SurveyMonkey", "Python"],
    challenges: [
      "Collecte de données représentatives sur 5 grandes villes",
      "Analyse de comportements d'usage complexes",
      "Identification des tendances émergentes post-COVID",
    ],
    solutions: [
      "Méthodologie mixte : enquêtes quantitatives et entretiens qualitatifs",
      "Segmentation avancée par clustering",
      "Modélisation prédictive des tendances",
    ],
    results: [
      "2000+ répondants interrogés",
      "Identification de 4 segments de marché clés",
      "Recommandations ayant guidé le lancement de 2 nouveaux services",
    ],
    gallery: ["/modern-ecommerce-platform.png", "/modern-brand-identity.png"],
    testimonial: {
      quote:
        "L'étude réalisée par EPF Projets nous a permis de comprendre en profondeur notre marché et d'orienter notre stratégie avec confiance.",
      author: "Pierre Durand",
      role: "Directeur Stratégie, UrbanMove",
    },
  },
  {
    slug: "benchmark-concurrentiel-fintech",
    title: "Benchmark Concurrentiel - FinTech",
    category: "Benchmark",
    image: "/iot-device-prototype-with-sensors.png",
    gradient: "from-[#E91E63] to-[#F6C90E]",
    description: "Analyse comparative des acteurs majeurs du secteur FinTech",
    longDescription:
      "Benchmark approfondi de 15 acteurs FinTech européens : analyse des offres, positionnement prix, stratégies marketing, expérience utilisateur et technologies utilisées. Matrice de positionnement et recommandations stratégiques.",
    client: "PayTech Solutions",
    year: "2024",
    duration: "2 mois",
    technologies: ["Excel", "Tableau", "Web Scraping", "Figma", "Miro"],
    challenges: [
      "Collecte d'informations sur des acteurs peu transparents",
      "Comparaison de modèles business hétérogènes",
      "Identification des facteurs clés de succès",
    ],
    solutions: [
      "Grille d'analyse standardisée multi-critères",
      "Mystery shopping pour évaluer l'expérience client",
      "Interviews d'experts du secteur",
    ],
    results: [
      "15 concurrents analysés sur 50+ critères",
      "Identification de 3 opportunités de différenciation",
      "Roadmap produit ajustée suite aux insights",
    ],
    gallery: ["/iot-device-prototype-with-sensors.png", "/3d-product-design-rendering.png"],
  },
  {
    slug: "cao-piece-mecanique",
    title: "CAO - Pièce Mécanique Innovante",
    category: "CAO",
    image: "/3d-product-design-rendering.png",
    gradient: "from-[#F6C90E] to-[#4F83CC]",
    description: "Conception et modélisation 3D d'une pièce mécanique haute précision",
    longDescription:
      "Conception complète d'une pièce mécanique innovante pour l'industrie automobile. Modélisation 3D, simulations de résistance, optimisation topologique et préparation pour fabrication additive.",
    client: "AutoTech Industries",
    year: "2024",
    duration: "4 mois",
    technologies: ["SolidWorks", "CATIA", "ANSYS", "Fusion 360", "Impression 3D"],
    challenges: [
      "Réduction du poids de 30% sans compromettre la résistance",
      "Optimisation pour fabrication additive",
      "Respect des normes automobiles strictes",
    ],
    solutions: [
      "Optimisation topologique par algorithmes génétiques",
      "Simulations FEA pour validation structurelle",
      "Design for Additive Manufacturing (DfAM)",
    ],
    results: [
      "Réduction de poids de 35% atteinte",
      "Coût de production réduit de 25%",
      "Prototype validé et mis en production",
    ],
    gallery: ["/3d-product-design-rendering.png", "/mobile-app-interface.png"],
    testimonial: {
      quote:
        "La maîtrise technique de l'équipe et leur approche innovante ont permis de dépasser nos objectifs de réduction de poids.",
      author: "Jean Moreau",
      role: "Ingénieur R&D, AutoTech Industries",
    },
  },
  {
    slug: "plateforme-ecommerce",
    title: "Plateforme E-commerce",
    category: "Développement Web",
    image: "/modern-ecommerce-platform.png",
    gradient: "from-[#4F83CC] to-[#E91E63]",
    description: "Une plateforme e-commerce moderne et performante",
    longDescription:
      "Développement d'une plateforme e-commerce complète avec gestion des stocks, paiements sécurisés et interface administrateur intuitive. Solution scalable conçue pour accompagner la croissance du client.",
    client: "TechRetail France",
    year: "2024",
    duration: "4 mois",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
    challenges: [
      "Gestion de milliers de produits avec performances optimales",
      "Intégration de multiples moyens de paiement",
      "Système de recommandations personnalisées",
    ],
    solutions: [
      "Architecture serverless pour une scalabilité maximale",
      "Cache intelligent avec Redis pour des temps de chargement < 1s",
      "Algorithme de recommandation basé sur l'IA",
    ],
    results: [
      "+150% d'augmentation des conversions",
      "Temps de chargement réduit de 70%",
      "98% de satisfaction client",
    ],
    gallery: ["/modern-ecommerce-platform.png", "/elegant-website-showcase.png"],
    testimonial: {
      quote:
        "EPF Projets a transformé notre vision en une plateforme exceptionnelle. Leur expertise technique et leur créativité ont dépassé nos attentes.",
      author: "Marie Dubois",
      role: "CEO, TechRetail France",
    },
  },
  {
    slug: "etude-faisabilite-energie",
    title: "Étude de Faisabilité - Énergie Renouvelable",
    category: "Étude de Marché",
    image: "/modern-brand-identity.png",
    gradient: "from-[#E91E63] to-[#4F83CC]",
    description: "Analyse de faisabilité pour un projet d'énergie solaire",
    longDescription:
      "Étude complète de faisabilité technique et économique pour l'installation de panneaux solaires sur sites industriels. Analyse ROI, dimensionnement, réglementation et plan de déploiement.",
    client: "GreenEnergy Corp",
    year: "2023",
    duration: "2 mois",
    technologies: ["PVsyst", "Excel", "AutoCAD", "Google Earth", "Python"],
    challenges: [
      "Évaluation précise du potentiel solaire sur 10 sites",
      "Optimisation du dimensionnement pour ROI maximal",
      "Navigation dans la réglementation complexe",
    ],
    solutions: [
      "Simulations détaillées avec données météo historiques",
      "Modélisation financière sur 25 ans",
      "Accompagnement administratif complet",
    ],
    results: ["ROI de 7 ans identifié", "Économies annuelles estimées à 180k€", "3 sites déjà équipés suite à l'étude"],
    gallery: ["/modern-brand-identity.png", "/elegant-website-showcase.png"],
  },
  {
    slug: "benchmark-ux-applications",
    title: "Benchmark UX - Applications Mobiles",
    category: "Benchmark",
    image: "/mobile-app-interface.png",
    gradient: "from-[#F6C90E] to-[#E91E63]",
    description: "Analyse comparative de l'expérience utilisateur de 20 applications",
    longDescription:
      "Benchmark UX approfondi de 20 applications mobiles leaders dans le secteur bancaire. Analyse des parcours utilisateurs, ergonomie, accessibilité et best practices. Recommandations concrètes pour amélioration.",
    client: "BankDigital",
    year: "2024",
    duration: "6 semaines",
    technologies: ["Figma", "Maze", "Hotjar", "UserTesting", "Miro"],
    challenges: [
      "Évaluation objective de l'expérience utilisateur",
      "Identification des patterns de succès",
      "Priorisation des recommandations",
    ],
    solutions: [
      "Tests utilisateurs avec 50+ participants",
      "Grille d'évaluation heuristique standardisée",
      "Scoring multi-critères pondéré",
    ],
    results: [
      "20 applications analysées en détail",
      "30+ recommandations actionnables",
      "Refonte UX guidée par les insights",
    ],
    gallery: ["/mobile-app-interface.png", "/elegant-website-showcase.png"],
    testimonial: {
      quote: "Le benchmark UX a révélé des opportunités d'amélioration que nous n'avions pas identifiées en interne.",
      author: "Claire Fontaine",
      role: "Head of Digital, BankDigital",
    },
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return project.find((p) => p.slug === slug)
}

export function getAllProjectSlugs(): string[] {
  return project.map((p) => p.slug)
}

export function getAllCategories(): string[] {
  const categories = project.map((p) => p.category)
  return Array.from(new Set(categories))
}
