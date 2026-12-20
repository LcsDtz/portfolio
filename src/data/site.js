// Source de vérité : CV de Lucas Dentz. Les liens vides ne sont pas affichés.
export const site = {
  name: 'Lucas Dentz',
  role: 'Développeur PHP Symfony – React',
  city: 'Lille',
  email: 'lucas.dentz@gmail.com',
  cv: '/CV_Lucas_Dentz.pdf',
  // À compléter : renseigner l'URL pour afficher le lien dans la section Contact.
  github: '',
  repo: 'https://github.com/LcsDtz/portfolio',
  linkedin: '',
};

export const nav = [
  { id: 'a-propos', label: 'À propos' },
  { id: 'agents', label: 'Agents IA' },
  { id: 'espace', label: 'Espace' },
  { id: 'methode', label: 'Méthode' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'projets', label: 'Projets' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export const facts = [
  { big: '4 ans', small: 'de développement back-end Symfony / API' },
  { big: 'M6 · Prisma · CNAM', small: 'des produits et services à fort trafic' },
  { big: 'Lille', small: 'télétravail ou présentiel, partout en France' },
];

export const stack = [
  {
    title: 'Backend',
    items: ['PHP', 'Symfony', 'API Platform', 'API REST', 'Doctrine', 'MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'Frontend & mobile',
    items: ['JavaScript', 'TypeScript', 'React', 'React Native (Expo)', 'Tailwind CSS', 'Foundation', 'CMS Grav'],
  },
  {
    title: 'Outils & méthodes',
    items: ['Git', 'Docker', 'Linux', 'PHPUnit', 'Stripe', 'Agile Scrum', 'Tag SEO & tracking'],
  },
  {
    title: 'Intelligence artificielle',
    items: [
      'Conception d’agents IA',
      'Skills spécialisés',
      'Automatisation de tâches',
      'Génération de contenu SEO',
      'Intégration d’API d’IA',
      'Optimisation du contexte et des tokens',
    ],
  },
];
