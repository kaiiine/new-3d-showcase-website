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
    slug: "benchmark-batteries-international",
    title: "Benchmark & Analyse Réglementaire Internationale – Batteries",
    category: "Benchmark & Étude Réglementaire",
    image: "/portfolio/bluesolutions/bs-1.png",
    gradient: "from-[#4F83CC] to-[#E91E63]",
    description: "Benchmark technologique et analyse réglementaire internationale dans le secteur des batteries.",
    longDescription:
      "EPF Projets a accompagné une entreprise industrielle dans la réalisation d’un benchmark européen des technologies de batteries tout-solide, ainsi que dans l’analyse des réglementations internationales liées aux batteries et aux substances PFAS. L’étude couvre le marché européen à l'international, et comprend également une analyse des tendances du marché des véhicules lourds.",
    client: "Blue Solutions",
    year: "2024",
    duration: "3 mois",
    technologies: ["Excel", "Veille réglementaire"],
    challenges: [
      "Analyser les réglementations actuelles et futures afin d’identifier leurs impacts sur les batteries et les substances utilisées, permettant au client d’adapter sa stratégie produit en toute conformité.",
      "Évaluer les acteurs du marché, leurs domaines d’expertise et les technologies émergentes pour définir le positionnement optimal de l’entreprise sur la filière batteries tout-solide",
      "Étudier les cadres réglementaires américain, indien et chinois afin de préparer d’éventuels partenariats et d’assurer une intégration conforme sur les marchés internationaux",
    ],
    solutions: [
      "Benchmark complet des concurrents européens du marché des batteries tout-solide",
      "Études réglementaires détaillées en euro et à l'international",
      "Analyse des tendances du secteur des camions lourds et exigences techniques",
    ],
    results: [
      "4 synthèses réglementaires produites au format PDF",
      "Classification structurée des concurrents du marché européen",
      "Liste des risques et opportunités par zone géographique",
    ],
    gallery: ["/portfolio/bluesolutions/bs-1.png", "/modern-brand-identity.png"],
    testimonial: {
      quote:
        "L’analyse et le benchmark fournis par EPF Projets ont été essentiels pour clarifier notre positionnement sur un secteur en pleine évolution.",
      author: "Direction Projets",
      role: "Blue Solutions",
    },
  },
  {
    slug: "application-carbone-talacata",
    title: "Développement d’une Application Mobile – Suivi Intelligent de l’Empreinte Carbone",
    category: "Développement d’Application Mobile",
    image: "/portfolio/talacata/talacata-5.jpeg",
    gradient: "from-[#1CB5E0] to-[#000851]",
    description: "Conception d’une application mobile intuitive et performante permettant aux utilisateurs de suivre et d’optimiser leur empreinte carbone.",
    
    longDescription:
      "EPF Projets a accompagné TALACATA dans la conception et le développement d’une application mobile iOS et Android dédiée au suivi de l’empreinte carbone. L’étude inclut la création d’une architecture technique complète, l’intégration d’API environnementales, la conception d’interfaces UI/UX modernes, ainsi que la production d’une première version fonctionnelle conforme au RGPD. L’application permet à l’utilisateur de suivre ses émissions carbone, analyser ses habitudes et découvrir des alternatives écoresponsables adaptées.",

    client: "TALACATA",
    year: "2024",
    duration: "3 mois",

    technologies: [
      "React Native",
      "Firebase",
      "Express.js",
      "GitHub"
    ],

    challenges: [
      "Concevoir une application fluide, ergonomique et conforme au RGPD",
      "Intégrer des API environnementales fiables pour un calcul carbone précis",
      "Créer une expérience utilisateur complète incluant tutoriel, wizards et visualisation des données",
      "Structurer une base de données hybride (Firebase + stockage local)"
    ],

    solutions: [
      "Développement d’un backend robuste avec Express.js et gestion sécurisée des données via Firebase",
      "Intégration des API ADEME et OpenFoodFacts pour alimenter le calcul d’impact carbone",
      "Création de maquettes UI/UX sur mesure en accord avec la charte graphique TALACATA",
      "Mise en place de wizards interactifs pour simplifier la prise en main",
      "Implémentation de graphiques dynamiques pour visualiser l’empreinte carbone sous forme d’indicateurs clairs"
    ],

    results: [
      "Livraison d’une première version fonctionnelle de l’application mobile",
      "Système complet de suivi des émissions carbone par action et par catégorie",
      "Visualisation avancée des données (graphique global et graphiques par catégorie)",
      "Base de recommandations écoresponsables intégrée"
    ],

    gallery: [
      "/portfolio/talacata/talacata-2.jpeg",
      "/portfolio/talacata/talacata-4.jpeg",
    ],
  },
  {
    slug: "experience-vr-pavillon-des-indes",
    title: "Expérience de Réalité Virtuelle – Pavillon des Indes (1878)",
    category: "Expérience Immersive & Modélisation 3D",
    image: "/portfolio/pavillon-des-indes/pdi-3.png",
    gradient: "from-[#FF6A88] to-[#BFE9FF]",
    description:
      "Conception d’une expérience de réalité virtuelle immersive retraçant la visite du Pavillon des Indes lors de l’Exposition universelle de 1878.",
    longDescription:
      "En partenariat avec École du Louvre Junior Conseil (EDLJC), EPF Projets a conçu une expérience de réalité virtuelle permettant aux visiteurs de redécouvrir le Pavillon des Indes tel qu’il apparaissait à l’Exposition universelle de 1878. L’étude a couvert l’écriture du script VR, la modélisation 3D de l’environnement, la mise en scène du parcours utilisateur et la mise en place du dispositif technique dans le musée. L’objectif : offrir une visite immersive, pédagogique et accessible au grand public, mêlant reconstitution historique et innovation technologique.",
    client: "Pavillon des Indes",
    year: "2024",
    duration: "3 mois",
    technologies: [
      "Blender",
      "Réalité virtuelle",
    ],
    challenges: [
      "Recréer fidèlement l’atmosphère de l’Exposition universelle de 1878 en VR",
      "Concevoir un parcours utilisateur immersif et fluide pour différents profils de visiteurs",
      "Assurer la cohérence entre contenu historique, narration et contraintes techniques du matériel VR"
    ],
    solutions: [
      "Rédaction d’un script VR détaillant l’environnement sonore et visuel ainsi que les événements de la visite",
      "Création d’un environnement 3D complet du hangar et du Pavillon des Indes, intégrant foule et détails architecturaux",
      "Mise en scène d’une expérience immersive guidée par un personnage narrateur, avec gestion des déplacements et interactions",
      "Installation et configuration du matériel VR in situ pour une utilisation simple par l’équipe du musée"
    ],
    results: [
      "Production d’un script de réalité virtuelle clé en main pour la visite du Pavillon des Indes",
      "Développement d’un environnement 3D immersif prêt à être exploité en casque VR",
      "Création d’une expérience de visite interactive, individuelle ou à deux, adaptée au grand public",
      "Accompagnement du musée dans la prise en main du dispositif et la mise en place du matériel"
    ],
    gallery: [
      "/portfolio/pavillon-des-indes/pdi-1.jpeg",
      "/portfolio/pavillon-des-indes/pdi-2.png"
    ],
    testimonial: {
      quote:
        "Grâce au travail conjoint d’EPF Projets et d’École du Louvre Junior Conseil, nous disposons d’une expérience VR immersive qui met en valeur notre patrimoine tout en offrant une médiation innovante à nos visiteurs.",
      author: "Responsable du Pavillon des Indes",
      role: "Direction culturelle"
    }
  },
  {
    slug: "modeleur-3d-bugada",
    title: "Développement d’un Logiciel de Modélisation 3D – Bugada & Compagnie",
    category: "Développement d’Application Web 3D",
    image: "/portfolio/bugada/bugada-2.png",
    gradient: "from-[#0099F7] to-[#F11712]",

    description:
      "Conception d’un logiciel web de modélisation 3D permettant à Bugada & Compagnie de simuler et visualiser les travaux proposés à leurs clients.",

    longDescription:
      "EPF Projets a accompagné ETABLISSEMENTS BERNARD BUGADA ET COMPAGNIE dans le développement d’un logiciel de modélisation 3D innovant. L’outil, destiné à être intégré à leur plateforme web interne, permet la création de murs, l’application de règles métiers spécifiques et la visualisation interactive des structures, tout en garantissant une expérience utilisateur fluide grâce à une interface UI/UX soignée. Développé en JavaScript, HTML, CSS et Three.js, ce logiciel constitue un support professionnel essentiel pour la démonstration des projets auprès de leurs clients.",

    client: "ETABLISSEMENTS BERNARD BUGADA ET COMPAGNIE",
    year: "2024",
    duration: "2 mois",

    technologies: [
      "JavaScript",
      "Three.js",
      "HTML",
      "CSS",
      "Linux (UNIX)"
    ],

    challenges: [
      "Créer une interface de modélisation 3D intuitive pour des utilisateurs non experts",
      "Implémenter plus de 50 règles métiers dictant la sélection des Legos de construction",
      "Gérer la création illimitée de murs perpendiculaires et paramétrables",
      "Assurer une fluidité de navigation et une ergonomie optimale",
      "Garantir la sécurité et la confidentialité via un système d’identification sécurisé"
    ],

    solutions: [
      "Développement d’un environnement 3D performant avec Three.js",
      "Conception d’une interface intuitive alliant ergonomie et fluidité",
      "Implémentation d’un moteur intelligent de création et de gestion des murs",
      "Automatisation des règles métier pour générer la combinaison optimale de blocs",
      "Ajout de contrôles 3D avancés pour visualiser précisément les projets"
    ],

    results: [
      "Livraison d’un logiciel web 3D complet, ergonomique et fonctionnel",
      "Interface de modélisation accessible en ligne via authentification sécurisée",
      "Visualisation en temps réel des murs créés, avec affichage automatique des dimensions",
      "Moteur de règles intégré pour contrôler la conformité des projets",
      "Guide utilisateur détaillé et documentation technique pour la mise en ligne"
    ],

    gallery: [
      "/portfolio/bugada/bugada-1.png",
      "/portfolio/bugada/bugada-2.png"
    ],

    testimonial: {
      quote:
        "Le logiciel développé par EPF Projets nous permet aujourd’hui de visualiser clairement nos projets auprès de nos clients. L’interface 3D est intuitive et les règles métiers ont été parfaitement intégrées.",
      author: "Direction Technique",
      role: "ETABLISSEMENTS BERNARD BUGADA ET COMPAGNIE"
    }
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
