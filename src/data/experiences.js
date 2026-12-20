// Reformulé à partir du CV, sans ajout de mission, de date ni de résultat.
export const experiences = [
  {
    id: 'cnam',
    featured: true,
    company: 'Caisse nationale de l’Assurance Maladie',
    short: 'CNAM',
    role: 'Développeur back-end (CDD)',
    dates: 'Sept. 2025 – avr. 2026',
    place: 'Valenciennes',
    summary: 'Évolution du portail ameli et d’applications internes, en équipe Scrum.',
    missions: [
      'Conception de fonctionnalités métier en PHP / Symfony.',
      'Optimisation et refactoring de services existants.',
      'Amélioration du référencement technique des contenus publics.',
      'Suivi des évolutions et des corrections applicatives en méthodologie Agile Scrum.',
    ],
    tech: ['Symfony', 'API REST', 'PostgreSQL', 'Docker', 'Git', 'Linux', 'Agile Scrum'],
  },
  {
    id: 'independant',
    company: 'Indépendant',
    role: 'Développeur full-stack mobile',
    dates: 'Depuis 2025',
    place: 'Lille',
    summary: 'Une application iOS / Android conçue de bout en bout, de l’interface mobile aux paiements.',
    missions: [
      'Développement du front mobile avec React Native (Expo) et TypeScript.',
      'Architecture backend serverless sur Supabase.',
      'Authentification, sécurité RLS et stockage de fichiers.',
      'Abonnements et paiements récurrents avec Stripe.',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Stripe'],
  },
  {
    id: 'prisma',
    featured: true,
    company: 'Digital Prisma Players',
    short: 'Prisma Media',
    role: 'Développeur back-end (CDD)',
    dates: 'Oct. 2023 – oct. 2024',
    place: 'Lille',
    summary:
      'Suite directe de l’alternance sur Croq’Kilos et Croq’Body, avec plus de responsabilités techniques et transverses.',
    missions: [
      'Plans de tag SEO et solutions de tracking sur les sites publics, privés et applications mobiles.',
      'Génération automatisée d’articles optimisés SEO via l’IA, et workflows de publication automatisée.',
      'Migration et refactorisation de l’API et des applications associées, de Symfony 4 à Symfony 6.',
      'Évolution continue des fonctionnalités dans un environnement agile.',
    ],
    result:
      'Contribution à une audience passée d’environ 20 000 à plus de 300 000 visites mensuelles, avec l’équipe et plusieurs leviers (SEO technique, tracking, contenus).',
    tech: ['Symfony', 'PHP', 'API Platform', 'MySQL', 'Docker', 'React', 'React Native', 'TypeScript', 'Tailwind', 'IA', 'SEO technique'],
  },
  {
    id: 'm6',
    featured: true,
    company: 'M6 Digital Services',
    short: 'Croq’Kilos',
    role: 'Développeur back-end (alternance)',
    dates: 'Sept. 2021 – sept. 2023',
    place: 'Lille',
    summary: 'Transformation de plateformes existantes en architectures orientées API, utilisées par des applications web et mobiles.',
    missions: [
      'Croq’Kilos : site privé statique transformé en API, applications React Native (web et mobile), refonte du site public sous CMS Grav, back-office React connecté à l’API.',
      'Croq’Body : conception d’une API dédiée, interconnectée à Croq’Kilos, site public sous CMS Grav, application mobile React Native et back-office React.',
      'Nouvelles fonctionnalités livrées à chaque sprint, en environnement agile.',
    ],
    tech: ['Symfony', 'API', 'React', 'React Native', 'CMS Grav', 'Agile'],
  },
];

export const formations = [
  { title: 'Master – Expert en Systèmes d’Information', school: 'ENIGMA', place: 'Lille', dates: 'Oct. 2021 – sept. 2023' },
  { title: 'Licence pro – Technologie de l’Information et Internet', school: 'Université Polytechnique Hauts-de-France', place: 'Valenciennes', dates: 'Sept. 2019 – août 2020' },
  { title: 'DEUST – Informatique d’Organisation des Systèmes d’Information', school: 'Université Polytechnique Hauts-de-France', place: 'Valenciennes', dates: 'Sept. 2016 – août 2019' },
];
