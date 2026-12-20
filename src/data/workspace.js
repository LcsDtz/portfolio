// Contenu du prototype « Un seul espace. Tous mes agents. »
// TOUT est simulé : aucune réponse ne vient d'un modèle, et aucun agent n'est réellement appelé.
// Chaque scénario est écrit à l'avance, dans la spécialité de l'agent (voir son dépôt pour ce qu'il fait vraiment).
// Blocs : text | list (ordered) | kv | code | finding

export const workspaceBanner =
  'Prototype de démonstration : les réponses sont écrites à l’avance, aucun modèle n’est appelé et aucun agent ne tourne ici.';

export const wsAgents = {
  git: {
    guardrails: ['Analyse par défaut : ne modifie rien sans confirmation explicite', 'Un hook de garde refuse les commandes destructrices'],
    scenarios: [
      {
        id: 'conflit',
        title: 'Conflit modify/delete',
        prompt: 'J’ai un conflit modify/delete sur src/config.py, aide-moi.',
        keywords: ['conflit', 'modify', 'delete', 'config', 'merge', 'rebase'],
        skill: 'git-conflicts',
        intro: 'Un conflit modify/delete veut dire qu’une branche a modifié le fichier pendant que l’autre le supprimait. Je n’ai encore rien modifié.',
        blocks: [
          {
            kind: 'list',
            title: 'Ce que je vérifierais d’abord',
            ordered: true,
            items: [
              'git status : confirmer l’opération en cours (merge, rebase ou cherry-pick).',
              'git log -- src/config.py sur chaque branche : pourquoi le fichier a-t-il été supprimé ?',
              'Chercher si son contenu a été déplacé ailleurs (renommage, refactorisation).',
            ],
          },
          {
            kind: 'kv',
            rows: [
              ['Garder le fichier', 'git add src/config.py'],
              ['Accepter la suppression', 'git rm src/config.py'],
            ],
          },
          { kind: 'text', text: 'Je n’exécute aucune des deux sans votre accord : le bon choix dépend de l’intention de l’équipe.' },
        ],
      },
      {
        id: 'reset',
        title: 'Reset --hard par erreur',
        prompt: 'J’ai fait un reset --hard par erreur.',
        keywords: ['reset', 'perdu', 'récup', 'recup', 'reflog', 'erreur', 'annuler'],
        skill: 'git-recovery',
        intro: 'Le travail déjà commité n’est presque jamais perdu : le reflog garde la trace des anciennes positions de HEAD pendant un certain temps.',
        blocks: [
          {
            kind: 'code',
            lang: 'bash',
            text: 'git reflog -10\n# repérer l’entrée juste avant le reset, par exemple HEAD@{1}\ngit branch sauvegarde HEAD@{1}',
          },
          { kind: 'text', text: 'Je crée une branche de sauvegarde plutôt que de refaire un reset : rien n’est écrasé.' },
          { kind: 'list', title: 'Limite', items: ['Les modifications jamais commitées ni mises de côté n’apparaissent pas dans le reflog : elles ne se récupèrent pas ainsi.'] },
        ],
      },
    ],
  },

  tests: {
    guardrails: ['Ne modifie jamais le code métier', 'Un hook demande confirmation avant toute écriture hors des tests'],
    scenarios: [
      {
        id: 'discount',
        title: 'Tests d’une classe de remise',
        prompt: 'Génère les tests de DiscountCalculator.',
        keywords: ['test', 'génère', 'genere', 'discount', 'calculator', 'phpunit', 'classe'],
        skill: 'phpunit',
        intro: 'Classe pure, sans dépendance : un test unitaire suffit, sans aucune doublure.',
        blocks: [
          {
            kind: 'kv',
            rows: [
              ['Niveau', 'Unitaire (TestCase)'],
              ['Doublures', 'Aucune'],
              ['Fichier', 'tests/Pricing/DiscountCalculatorTest.php'],
            ],
          },
          {
            kind: 'list',
            title: 'Cas retenus',
            items: ['Nominal : 50 % de 1000 donne 500.', 'Bornes : 0 % et 100 %.', 'Arrondi : 10 % de 999 donne 899.', 'Pourcentage hors bornes : exception attendue.'],
          },
          { kind: 'text', text: 'Dans un vrai projet, l’agent exécute ensuite les tests ciblés puis la suite concernée. Ici, rien n’est exécuté.' },
        ],
      },
      {
        id: 'niveau',
        title: 'Quel niveau pour un repository ?',
        prompt: 'Quel niveau de test pour un repository Doctrine ?',
        keywords: ['niveau', 'repository', 'intégration', 'integration', 'doctrine', 'kernel', 'base'],
        skill: 'doctrine',
        intro: 'Un repository se teste en intégration (KernelTestCase) avec une vraie base de test : doubler l’EntityManager ne vérifierait que la plomberie, pas la requête.',
        blocks: [
          {
            kind: 'list',
            title: 'Ce que je testerais',
            items: ['Les filtres et le tri de chaque requête.', 'Les relations après flush().', 'La pagination et les cas vides.'],
          },
          { kind: 'text', text: 'Toujours sur une base dédiée aux tests, jamais sur celle de production.' },
        ],
      },
    ],
  },

  doctrine: {
    guardrails: ['Lecture seule : ne modifie ni fichiers, ni base, ni migrations', 'Écrit la requête mais ne l’exécute pas sans confirmation'],
    scenarios: [
      {
        id: 'qb',
        title: 'Du SQL au QueryBuilder',
        prompt: 'Transforme ce SQL en QueryBuilder : les commandes payées d’un pays depuis une date, 20 par page.',
        keywords: ['sql', 'querybuilder', 'doctrine', 'transforme', 'convertir', 'requête', 'requete', 'commande'],
        skill: 'doctrine-querybuilder',
        intro: 'Voici une méthode de repository avec paramètres liés. Je suppose les entités Order et Customer, à confirmer.',
        blocks: [
          {
            kind: 'code',
            lang: 'php',
            text: `public function findPaidByCountry(string $country, \\DateTimeImmutable $since, int $page, int $perPage = 20): array
{
    return $this->createQueryBuilder('o')
        ->innerJoin('o.customer', 'c')
        ->addSelect('c')
        ->andWhere('c.country = :country')
        ->andWhere('o.status = :status')
        ->andWhere('o.createdAt >= :since')
        ->setParameter('country', $country)
        ->setParameter('status', 'paid')
        ->setParameter('since', $since)
        ->orderBy('o.createdAt', 'DESC')
        ->setFirstResult(($page - 1) * $perPage)
        ->setMaxResults($perPage)
        ->getQuery()
        ->getResult();
}`,
          },
          {
            kind: 'list',
            title: 'Remarques',
            items: ['addSelect(\'c\') évite un N+1 si le client est affiché dans la liste.', 'Un OFFSET élevé devient coûteux : prévoir une pagination par curseur au-delà de quelques milliers de lignes.'],
          },
        ],
      },
      {
        id: 'index',
        title: 'Requête lente, quel index ?',
        prompt: 'Cette requête est lente, quel index ajouter ?',
        keywords: ['lente', 'index', 'explain', 'performance', 'optimiser', 'lenteur'],
        skill: 'sql-performance',
        intro: 'Sans résultat EXPLAIN, je ne peux proposer que des pistes, pas un gain mesuré. Je ne fabrique jamais de plan d’exécution.',
        blocks: [
          {
            kind: 'list',
            title: 'Ce que je vérifierais',
            ordered: true,
            items: [
              'EXPLAIN de la requête : type d’accès, index utilisé, nombre de lignes estimé.',
              'Index composite (status, created_at) si le filtre porte sur status et le tri sur created_at.',
              'Pas de fonction appliquée à une colonne indexée dans le WHERE.',
              'Pagination par curseur si l’OFFSET est profond.',
            ],
          },
          { kind: 'text', text: 'Collez l’EXPLAIN et je l’interprète ligne par ligne.' },
        ],
      },
    ],
  },

  review: {
    guardrails: ['Ne modifie pas le code', 'Ne pousse aucun commit et ne fusionne aucune Merge Request'],
    scenarios: [
      {
        id: 'diff',
        title: 'Relecture d’un diff',
        prompt: 'Relis ce diff : export des logs par équipe.',
        keywords: ['relis', 'relecture', 'diff', 'mr', 'merge', 'review', 'revue'],
        skill: null,
        intro: 'Quatre remarques, classées par gravité. Je ne signale que ce qui a un impact.',
        blocks: [
          { kind: 'finding', level: 'CRITICAL', line: 4, text: 'Injection SQL : le paramètre team est concaténé dans la requête. Utiliser un paramètre lié.' },
          { kind: 'finding', level: 'CRITICAL', line: 4, text: 'Contrôle d’accès : l’équipe vient de la requête et non de l’utilisateur connecté. On peut lire les logs d’une autre équipe.' },
          { kind: 'finding', level: 'WARNING', line: 6, text: 'Une requête par ligne (N+1), et $row est une copie : la valeur owner est perdue.' },
          { kind: 'finding', level: 'SUGGESTION', line: 5, text: 'Paginer l’export si la table logs est volumineuse.' },
          { kind: 'text', text: 'Aucun commit, aucune modification : je commente seulement.' },
        ],
      },
      {
        id: 'regression',
        title: 'Risques de régression',
        prompt: 'Y a-t-il un risque de régression dans cette Merge Request ?',
        keywords: ['régression', 'regression', 'risque', 'impact', 'casse'],
        skill: null,
        intro: 'Sur une vraie MR, je lis le diff puis seulement les fichiers qu’il appelle. Voici, à titre d’exemple, le type de risques que je signale.',
        blocks: [
          { kind: 'finding', level: 'WARNING', text: 'La signature d’une méthode publique a changé : vérifier tous ses appelants, y compris hors du diff.' },
          { kind: 'finding', level: 'WARNING', text: 'Une condition est modifiée sans test qui fige l’ancien comportement.' },
          { kind: 'finding', level: 'SUGGESTION', text: 'Ajouter un test de non-régression sur le cas qui motivait la modification.' },
        ],
      },
    ],
  },

  business: {
    guardrails: ['Aucune intégration : il produit du texte à copier dans vos outils', 'N’invente ni règle, ni délai, ni estimation : il pose la question'],
    scenarios: [
      {
        id: 'ticket',
        title: 'Une demande devient un ticket',
        prompt: 'Des clients veulent retrouver leurs anciennes factures en PDF, idéalement avant la fin du mois. Fais-moi un ticket.',
        keywords: ['ticket', 'facture', 'pdf', 'client', 'demande', 'besoin'],
        skill: 'ticket-writing',
        intro: 'Voici le ticket. Les informations qui manquent sont en fin de message, sous forme de questions.',
        blocks: [
          {
            kind: 'kv',
            rows: [
              ['Titre', 'Espace client : télécharger ses factures au format PDF'],
              ['Besoin', 'En tant que client, je veux retrouver mes factures passées et les télécharger pour les archiver.'],
              ['Priorité suggérée', 'Moyenne à haute (échéance indiquée : fin du mois)'],
            ],
          },
          {
            kind: 'list',
            title: 'Critères d’acceptation',
            items: ['Le client connecté voit la liste de ses factures.', 'Chaque facture se télécharge en PDF.', 'Un client ne peut jamais accéder aux factures d’un autre.'],
          },
          { kind: 'list', title: 'Questions pour le demandeur', items: ['Sur quelle période d’historique ?', 'Les factures existent-elles déjà en PDF ?'] },
        ],
      },
      {
        id: 'decoupe',
        title: 'Découper un projet',
        prompt: 'Découpe ce projet et dis-moi quoi faire en premier.',
        keywords: ['découpe', 'decoupe', 'projet', 'priorité', 'priorite', 'prioriser', 'ordre', 'planning'],
        skill: 'project-planning',
        intro: 'Je découpe et j’ordonne sans inventer de délais ni d’estimations.',
        blocks: [
          {
            kind: 'list',
            title: 'Ordre proposé',
            ordered: true,
            items: [
              'Cadrer : confirmer l’objectif et qui valide.',
              'Lister les dépendances : accès, données, décisions en attente.',
              'Livrer une première version utilisable, puis itérer.',
            ],
          },
          { kind: 'list', title: 'Questions bloquantes', items: ['Qui tranche en cas de désaccord sur le périmètre ?', 'Quelle est la vraie contrainte de date, et d’où vient-elle ?'] },
        ],
      },
    ],
  },

  seo: {
    guardrails: ['Les chiffres et études sans source sont marqués « à vérifier »', 'Sujet peu documenté : article plus court, limite annoncée'],
    scenarios: [
      {
        id: 'article',
        title: 'Article complet sur un mot-clé',
        prompt: 'Rédige un article sur le petit-déjeuner riche en protéines.',
        keywords: ['article', 'rédige', 'redige', 'rédiger', 'seo', 'contenu', 'petit-déjeuner', 'protéines'],
        skill: 'seo-writing',
        intro: 'Je livre quatre parties distinctes : l’analyse SEO, le plan, l’article rédigé et la vérification. Voici l’analyse, extraite d’une vraie réponse de l’agent.',
        blocks: [
          {
            kind: 'kv',
            rows: [
              ['Mot-clé principal', 'petit-déjeuner riche en protéines'],
              ['Intention', 'Informationnelle et pratique'],
              ['Titre SEO', 'Petit-déjeuner riche en protéines : 7 idées simples et conseils'],
              ['Volumes de recherche', 'Non disponibles : je n’en invente pas'],
            ],
          },
          { kind: 'text', text: 'Le plan de 15 titres et l’article de 983 mots (rédigé section par section) se parcourent dans la démonstration de la fiche SEO Content Agent, plus haut.' },
        ],
      },
      {
        id: 'motscles',
        title: 'Pistes de mots-clés',
        prompt: 'Quels mots-clés pour un blog de cuisine ?',
        keywords: ['mots-clés', 'mots-cles', 'mot-clé', 'mot-cle', 'keyword', 'recherche', 'blog'],
        skill: 'keyword-research',
        intro: 'Sans données de volume, je ne chiffre rien. Je classe des pistes par intention ; ce sont des hypothèses à valider avec un outil de volumes.',
        blocks: [
          {
            kind: 'list',
            title: 'Pistes',
            items: ['Informationnelle : « comment réussir une pâte brisée ».', 'Pratique : « idées de repas rapides en semaine ».', 'Comparaison : « cuisson vapeur ou four : que choisir ».'],
          },
          { kind: 'text', text: 'Étape suivante : choisir un mot-clé principal, puis demander le plan et l’article.' },
        ],
      },
    ],
  },
};

// Mode « Tous les agents » : répartition FICTIVE d'une demande entre quatre agents.
export const allMode = {
  name: 'Tous les agents',
  tagline: 'Une demande, plusieurs spécialités. La répartition est fictive.',
  example:
    'Prépare la mise en place d’une nouvelle fonctionnalité : analyse le besoin, identifie les impacts techniques, propose les tests nécessaires et vérifie les risques de régression.',
  keywords: ['fonctionnalité', 'fonctionnalite', 'nouvelle', 'mise en place', 'impacts', 'régression', 'regression', 'prépare', 'prepare'],
  intro:
    'Aucune fonctionnalité précise n’est donnée : le prototype s’appuie sur un exemple écrit à l’avance, le téléchargement des factures en PDF depuis l’espace client. Voici comment la demande est répartie (répartition fictive, aucun agent n’est réellement appelé).',
  plan: [
    { agent: 'business', task: 'Structurer le besoin' },
    { agent: 'doctrine', task: 'Analyser les impacts sur la base de données' },
    { agent: 'tests', task: 'Proposer les tests nécessaires' },
    { agent: 'review', task: 'Identifier les risques de régression' },
  ],
  results: {
    business: [
      {
        kind: 'kv',
        rows: [
          ['Besoin', 'Le client retrouve et télécharge ses factures passées depuis son espace.'],
          ['Acteur', 'Le client connecté'],
        ],
      },
      { kind: 'list', title: 'Critères d’acceptation', items: ['Liste des factures du client uniquement.', 'Téléchargement de chaque facture en PDF.', 'Aucun accès aux factures d’un autre client.'] },
      { kind: 'list', title: 'À confirmer avec le métier', items: ['Période d’historique à couvrir ?', 'Les PDF existent-ils déjà ?'] },
    ],
    doctrine: [
      { kind: 'text', text: 'Sans accès au schéma, ce sont des hypothèses à confirmer.' },
      {
        kind: 'list',
        title: 'Impacts sur la base de données',
        items: [
          'Lecture seule sur la table des factures : aucune migration si le PDF est généré à la demande.',
          'Index probable sur (client, date d’émission) pour la liste, à vérifier avec EXPLAIN.',
          'Si les PDF sont stockés, prévoir où et comment les rattacher à la facture.',
        ],
      },
    ],
    tests: [
      {
        kind: 'list',
        title: 'Tests proposés',
        items: [
          'Unitaire : la règle « un client ne voit que ses factures ».',
          'Intégration : la requête de liste (tri, limite, client) sur une base de test.',
          'Fonctionnel : anonyme refusé ; client A obtient son PDF ; client A refusé sur la facture de B.',
        ],
      },
    ],
    review: [
      { kind: 'finding', level: 'CRITICAL', text: 'Vérifier que la facture appartient au client connecté avant de la servir : sinon, changer l’identifiant dans l’URL suffit à lire celle d’un autre.' },
      { kind: 'finding', level: 'WARNING', text: 'Risque de régression sur le contrôle d’accès existant de l’espace client : contrôler les règles de sécurité déjà en place.' },
      { kind: 'finding', level: 'SUGGESTION', text: 'Si la génération du PDF est lente, la sortir de la requête HTTP.' },
    ],
  },
  synthesis: {
    title: 'Synthèse et ordre de travail',
    items: [
      'Faire valider les deux questions au métier.',
      'Confirmer le schéma et l’index.',
      'Écrire d’abord les tests d’accès, puis implémenter.',
      'Relire la Merge Request en visant le contrôle d’accès.',
    ],
    note: 'Chaque bloc vient d’un agent différent dans le scénario, mais ici tout est écrit à l’avance : il n’y a pas d’orchestration réelle entre agents.',
  },
};

export const fallbackReply =
  'Je ne peux répondre qu’à des demandes écrites à l’avance : ce prototype n’appelle aucun modèle. Choisissez l’une des demandes suggérées sous le champ de saisie.';

// Historique : une conversation d'exemple déjà « jouée » par agent (le second scénario).
export const seededScenario = 1;
