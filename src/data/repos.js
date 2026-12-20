// Dépôts publics des agents. Chaque URL a été vérifiée en accès anonyme (HTTP 200) le 20/12/2026,
// après l'audit de sécurité de chaque dépôt. N'ajouter une entrée que si le dépôt est réellement public :
// la fiche n'affiche un lien que pour les agents présents ici.
const gh = (repo, path = '', kind = 'tree') => `https://github.com/LcsDtz/${repo}${path ? `/${kind}/main/${path}` : ''}`;

export const agentRepos = {
  git: {
    name: 'Agent-Github',
    url: gh('Agent-Github'),
    extra: [
      { label: 'README', href: gh('Agent-Github', 'README.md', 'blob') },
      { label: 'Architecture', href: gh('Agent-Github', 'docs/ARCHITECTURE.md', 'blob') },
      { label: 'Skills', href: gh('Agent-Github', '.claude/skills') },
      { label: 'Tests', href: gh('Agent-Github', 'tests') },
    ],
  },
  tests: {
    name: 'symfony-test-agent',
    url: gh('symfony-test-agent'),
    extra: [
      { label: 'README', href: gh('symfony-test-agent', 'README.md', 'blob') },
      { label: 'Skills', href: gh('symfony-test-agent', '.claude/skills') },
      { label: 'Hook de protection', href: gh('symfony-test-agent', '.claude/hooks') },
    ],
  },
  doctrine: {
    name: 'Agent-MySQL-Doctrine',
    url: gh('Agent-MySQL-Doctrine'),
    extra: [
      { label: 'README', href: gh('Agent-MySQL-Doctrine', 'README.md', 'blob') },
      { label: 'Architecture', href: gh('Agent-MySQL-Doctrine', 'docs/ARCHITECTURE.md', 'blob') },
      { label: 'Skills', href: gh('Agent-MySQL-Doctrine', '.claude/skills') },
      { label: 'Tests', href: gh('Agent-MySQL-Doctrine', 'tests') },
    ],
  },
  review: {
    name: 'Agent-Code-Review-Git',
    url: gh('Agent-Code-Review-Git'),
    extra: [
      { label: 'README', href: gh('Agent-Code-Review-Git', 'README.md', 'blob') },
      { label: 'Règles de relecture', href: gh('Agent-Code-Review-Git', 'docs/REVIEW_RULES.md', 'blob') },
      { label: 'Agent', href: gh('Agent-Code-Review-Git', '.claude/agents') },
      { label: 'Tests', href: gh('Agent-Code-Review-Git', 'tests') },
    ],
  },
  business: {
    name: 'business-agent',
    url: gh('business-agent'),
    extra: [
      { label: 'README', href: gh('business-agent', 'README.md', 'blob') },
      { label: 'Skills', href: gh('business-agent', '.claude/skills') },
      { label: 'Règles des tickets', href: gh('business-agent', 'docs/TICKET_RULES.md', 'blob') },
      { label: 'Tests', href: gh('business-agent', 'tests') },
    ],
  },
  seo: {
    name: 'seo-content-agent',
    url: gh('seo-content-agent'),
    extra: [
      { label: 'README', href: gh('seo-content-agent', 'README.md', 'blob') },
      { label: 'Skills', href: gh('seo-content-agent', '.claude/skills') },
      { label: 'Documentation', href: gh('seo-content-agent', 'docs') },
      { label: 'Exemples de sorties réelles', href: gh('seo-content-agent', 'tests/examples') },
    ],
  },
};
