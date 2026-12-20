// `tech` est volontairement vide quand le CV ne précise pas la stack.
export const projects = [
  {
    id: 'mobile',
    art: 'mobile',
    title: 'Application mobile iOS / Android',
    context: 'Activité indépendante · depuis 2025',
    text: 'Application multiplateforme conçue de bout en bout : interface React Native, backend serverless, authentification sécurisée par RLS, stockage de fichiers et abonnements récurrents.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Stripe'],
  },
  {
    id: 'migration',
    art: 'migration',
    title: 'Migration d’une API Symfony 4 vers Symfony 6',
    context: 'Digital Prisma Players · 2023 – 2024',
    text: 'Migration et refactorisation d’une API et des applications qui en dépendent, menée en parallèle des évolutions fonctionnelles.',
    tech: ['Symfony', 'PHP', 'API Platform', 'Docker'],
  },
  {
    id: 'seo',
    art: 'seo',
    title: 'Automatisation SEO assistée par IA',
    context: 'Digital Prisma Players · 2023 – 2024',
    text: 'Pipelines de génération d’articles optimisés SEO et workflows de publication automatisée. Durant cette période, l’audience est passée d’environ 20 000 à plus de 300 000 visites mensuelles : un résultat d’équipe, auquel ce travail a contribué sans en être l’unique cause.',
    tech: ['IA', 'SEO technique', 'Automatisation', 'API'],
  },
  {
    id: 'champiibot',
    art: 'bot',
    title: 'ChampiiBot',
    context: 'Bot Twitch',
    text: 'Un bot qui lit les discussions du chat et en génère des résumés humoristiques.',
    tech: [],
  },
];
