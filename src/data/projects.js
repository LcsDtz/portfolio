// `tech` est volontairement vide quand le CV ne précise pas la stack.
// Les quatre projets suivent la même fiche : contexte, titre, court texte, technologies.
// Un projet peut ajouter un bloc repliable `more` (fonctionnement, limites) sans changer la taille de sa carte.
export const projects = [
  {
    id: 'mobile',
    art: 'mobile',
    title: 'Dog’Em’All — application mobile iOS / Android',
    context: 'Activité indépendante · depuis 2025',
    text: 'Application multiplateforme développée de bout en bout : interface React Native, backend Supabase, droits d’accès par RLS, photos stockées en privé et abonnement via Stripe. Le code source est privé ; une simulation jouable est présentée juste après cette section.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Stripe'],
    link: { href: '#demo-dogemall', label: 'Voir la démonstration interactive' },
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
    id: 'twitch',
    art: 'bot',
    title: 'Bot Twitch — Analyse et résumés du chat',
    context: 'Bot Twitch · analyse du chat par IA',
    text: 'Pendant un live, le streamer ne peut pas suivre chaque message. Ce bot lit le chat, garde le fil des échanges et publie de temps en temps une courte chronique humoristique, rédigée par un modèle d’IA et adaptée à l’ambiance du moment.',
    tech: ['Node.js', 'JavaScript (ESM)', 'Twitch EventSub', 'API Twitch', 'API OpenAI', 'Supabase'],
    more: {
      title: 'Fonctionnement et limites',
      stepsTitle: 'Comment ça fonctionne',
      steps: [
        'Il observe le chat en direct : chaque message arrive par les événements Twitch (EventSub). Il ignore ses propres messages, ceux d’un autre bot de modération et les messages d’action.',
        'Il garde en mémoire les derniers messages (leur nombre est réglable) et compte ceux arrivés depuis son dernier résumé.',
        'À intervalle régulier, si assez de messages ont été échangés et que le live est en cours, il prépare sa demande : une consigne de ton, les messages récents, un peu de contexte plus ancien et ses derniers résumés pour ne pas répéter ses blagues.',
        'Un modèle d’IA (API OpenAI) rédige un résumé d’une ou deux phrases, piquant mais bienveillant.',
        'Le texte est nettoyé (mentions retirées, longueur limitée) puis publié dans le chat via l’API Twitch.',
        'Fréquence, nombre minimal de messages, taille de la mémoire et consigne se règlent dans une base Supabase, relue chaque minute : pas de redéploiement pour les changer.',
      ],
      extra: 'Le même bot accueille les nouveaux abonnés, remercie les chaînes qui font un raid et compte une émote choisie, avec un bilan horaire.',
      limitsTitle: 'Ce qu’il ne fait pas',
      limits: [
        'Il ne lit que le texte des derniers messages, ni la vidéo du live, ni les images : il peut se tromper de ton.',
        'Sa mémoire vit dans le processus : elle est perdue à chaque redémarrage.',
        'Aucun test automatisé n’est écrit ; le contenu publié n’est encadré que par la consigne et le nettoyage du texte.',
        'Le code n’est pas public.',
      ],
    },
  },
];
