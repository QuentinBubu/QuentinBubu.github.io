export const profile = {
  name: "Quentin Buffard",
  role: "Développeur Backend & FullStack",
  education: "Master Informatique - Parcours FullStack (Université Pasquale Paoli, Corte)",
  email: "quentin2004.buffard@gmail.com",
  github: "https://github.com/QuentinBubu",
  linkedin: "https://www.linkedin.com/in/quentin-buffard/",
  cookpad: "https://cookpad.com/fr/profil/112554762",
  cvUrl: "/CV.pdf",
};

export const certifications= [
  {
    title: "PSC-1 (Prévention et Secours Civiques de niveau 1)",
    issuer: "Protection Civile / Sécurité Civile",
    date: "2022",
    category: "Secourisme & Terrain",
    badge: "Secourisme",
    credentialUrl: ""
  },
  {
    title: "Certification CLES B1 - Anglais",
    issuer: "Certificat de Compétences en Langues de l'Enseignement Supérieur",
    date: "2024",
    category: "Langues",
    badge: "Niveau B1",
    credentialUrl: ""
  },
  {
    title: "Certification Pix",
    issuer: "Pix",
    date: "2021",
    category: "Tech & Cloud",
    badge: "Validé",
    credentialUrl: ""
  },
  {
    title: "Les enjeux du numérique et de la cybersécurité",
    issuer: "Université de Corse",
    date: "2026",
    category: "Tech & Cloud",
    badge: "Validé",
    credentialUrl: ""
  }
];

export const modalities = [
  {
    id: "ct",
    label: "CT",
    title: "Tomodensitométrie (CT / Scanner)",
    summary: "Reconstruction volumique, coupes axiales et pipelines de données haute précision.",
    focus: "Rigueur backend, traitement structuré et fiabilité des flux.",
  },
  {
    id: "pet",
    label: "PET",
    title: "Imagerie fonctionnelle (PET)",
    summary: "Visualisation métabolique, fusion d'images et interprétation quantitative.",
    focus: "Corrélation multi-sources et tableaux de bord analytiques.",
  },
  {
    id: "irm",
    label: "IRM",
    title: "Imagerie par Résonance Magnétique (IRM)",
    summary: "Contraste des tissus mous, séquences multi-planaires et précision diagnostique.",
    focus: "Architecture logicielle propre et sens du détail.",
  },
  {
    id: "radio",
    label: "Radiologie",
    title: "Radiologie & Systèmes de soin",
    summary: "Outils numériques au service des praticiens et de la prise en charge patient.",
    focus: "Écho direct avec mon PSC-1 et mon bénévolat en EHPAD.",
  },
  {
    id: "robot",
    label: "Robotique",
    title: "Robotique & Systèmes embarqués",
    summary: "Pilotage matériel, capteurs et automatisation temps réel.",
    focus: "Expérience concrète avec mon contrôle d'imprimante 3D en Rust sur Raspberry Pi.",
  },
];

export const experiences = [
  {
    period: "2024 - 2025",
    title: "Stage & Alternance Développeur · IPM France",
    category: "Backend & Web",
    summary: "Amélioration de systèmes existants, tableaux de bord automatisés, serveurs Linux et formation de stagiaires.",
    details: "Conception de graphiques automatisés à partir des bornes intéractives. Mise en place de tâches CRON, recueil des besoins afin de les traduire en fonctionnalités. Gestion des données et déploiement sur environnements Linux.",
    stack: ["C#", "PostgreSQL", "Firebird", "Blazor", "ApexCharts", "Linux", "CRON", "Dataviz", "Git"],
  },
  {
    period: "2025",
    title: "Contrôle d'imprimante 3D en Rust",
    category: "Systèmes & Embarqué",
    summary: "Pilotage d'une impression à distance avec retour caméra et envoi de commandes.",
    details: "Développement en Rust déployé sur Raspberry Pi avec serveur Apache et conteneurisation Docker en équipe.",
    stack: ["Rust", "Raspberry Pi", "Docker", "Apache", "Caméra"],
  },
  {
    period: "2024",
    title: "MAN - Modélisation & simulation de trajets / bus",
    category: "Backend & Architecture",
    url: "https://github.com/QuentinBubu/Man",
    summary: "Application PHP orientée objet modélisant arrêts, routes, parcours, bus, personnes et gestion du temps à partir de données JSON.",
    details: "Architecture découpée par responsabilités (Entities, Actions, Factories, Loaders, Manager, Enums, Exceptions, Timer et Interfaces) accompagnée de tests (RoutesTest, TrajetsTest) et de jeux de données JSON.",
    stack: ["PHP", "POO", "JSON", "Tests unitaires", "Modélisation"],
  },
  {
    period: "2024 - 2026",
    title: "Homelab Personnel & Infrastructure",
    category: "Systèmes & Réseau",
    summary: "Création d'un serveur domestique à partir de matériel de récupération.",
    details: "Administration Linux et essais de différentes distributions, gestion réseau et de périphériques, auto-hébergement de services et maintenance matérielle.",
    stack: ["Linux", "Réseau", "Auto-hébergement", "Hardware", "Virtualisation", "Docker", "Debian", "Bluetooth", "DVD", "NAS", "RAID"],
  },
  {
    period: "2022 - 2025",
    title: "Présentation de la formation et des projets étudiants",
    category: "Communication & Équipe",
    summary: "Présentation de la formation et des projets étudiants à des collégiens et lycéens.",
    details: "Communication, vulgarisation et démonstration de projets techniques à un public non spécialisé. Participation à des manifestations telles que le salon de l'étudiant, le forum des métiers, journées portes ouvertes et des interventions dans des établissements scolaires.",
    stack: ["Communication", "Vulgarisation", "Démonstration"],
  },
  {
    period: "2024 - 2025",
    title: "Nuit de l'Info",
    category: "Équipe",
    summary: "Organisation locale de La Nuit de l'Info au sein de l'IUT de Valence.",
    details: "Coordination logistique/management d'équipes étudiantes. Mise en place et à disposition de multiples machines virtuelles pour les participants. Gestion du bon déroulement de l'événement et de la communication avec les participants.",
    stack: ["Gestion de projet", "Virtualisation", "Communication", "Événementiel"],
  },
  {
    period: "2022",
    title: "Ballon météo (Labo LOAD)",
    category: "Embarqué & Équipe",
    summary: "Programme embarqué sous contraintes techniques strictes.",
    details: "Développement selon cahier des charges d'un programme embarqué pour un ballon météo avec divers capteurs au sein du LOAD.",
    stack: ["Embarqué", "Arduino"],
    images: [
      {
        title: "Ballon météo du Labo LOAD",
        alt: "Ballon météo du Labo LOAD",
        src: "/images/ballon-meteo.png",
      },
    ],
  },
];

export const stackGroups = [
  { title: "Backend & Systèmes", items: ["C#", "Rust", "Python", "PHP", "Laravel", "Symfony", "Node.js", "Java", "C"] },
  { title: "Frontend & Web", items: ["TypeScript", "Blazor", "Vue.js", "Inertia.js", "Tailwind CSS", "HTML / CSS"] },
  { title: "Bases de données", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Firebird", "Firebase"] },
  { title: "Infra & Outils", items: ["Linux", "Docker", "Git / GitHub / GitLab", "OpenAPI / Swagger"] },
];