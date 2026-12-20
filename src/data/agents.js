// Contenu des six agents. Les démonstrations sont SIMULÉES : aucun modèle n'est appelé.
// Blocs de sortie : code | text | list | kv | finding

export const categories = [
  { id: 'dev', label: 'Développement', note: 'au quotidien, dans le code' },
  { id: 'metier', label: 'Métier', note: 'entre les équipes et les développeurs' },
];

export const agents = [
  {
    id: 'git',
    name: 'Git Agent',
    category: 'dev',
    short: 'Conflits, historique, récupération',
    tagline: 'Démêle les conflits et les historiques sans jamais détruire le travail de l’équipe.',
    problem:
      'Un conflit de fusion ou une erreur de rebase coûte du temps, et une commande mal choisie (reset, force push) peut effacer le travail de quelqu’un.',
    features: [
      'Analyse des conflits Git',
      'Aide à la résolution de conflits',
      'Analyse des branches et de l’historique',
      'Accompagnement des opérations d’intégration',
      'Aide à la récupération après une erreur Git',
      'Règles de sécurité contre les opérations destructrices',
    ],
    skills: ['git-fundamentals', 'git-conflicts', 'git-integration', 'git-analysis', 'git-recovery'],
    skillsNote: 'Cinq Skills spécialisés plutôt qu’un seul prompt généraliste : chacun ne charge que ce dont la situation a besoin.',
    env: ['Git'],
    demo: {
      title: 'Un conflit de fusion à résoudre',
      inputLabel: 'src/Service/PriceCalculator.php',
      inputLang: 'conflict',
      input: `public function total(int $basePrice, ?string $code): int
{
<<<<<<< HEAD (feature/promo-code)
    return $this->applyPromo($basePrice, $code);
=======
    return $this->applyVat($basePrice);
>>>>>>> main
}`,
      log: [
        'Lecture des marqueurs : 1 fichier, 1 bloc en conflit',
        'Analyse de l’historique des deux branches',
        'Intention de feature/promo-code : appliquer un code promo',
        'Intention de main : appliquer la TVA',
        'Contrôle de sécurité : aucune opération destructrice nécessaire',
      ],
      outputLabel: 'Proposition',
      output: [
        { kind: 'text', text: 'Les deux modifications sont compatibles. Le code promo s’applique avant la TVA.' },
        { kind: 'code', lang: 'plain', text: `    return $this->applyVat($this->applyPromo($basePrice, $code));` },
        { kind: 'list', title: 'Étapes suivantes', items: ['Lancer les tests du service.', 'git add src/Service/PriceCalculator.php', 'git merge --continue'] },
        { kind: 'list', title: 'Refusé par les règles de sécurité', items: ['git push --force', 'git reset --hard', 'git clean -fd'] },
      ],
    },
  },
  {
    id: 'tests',
    name: 'Symfony Test Agent',
    category: 'dev',
    short: 'Tests PHPUnit pour Symfony',
    tagline: 'Choisit le bon niveau de test, écrit les tests PHPUnit, et ne touche jamais au code métier.',
    problem:
      'Les tests manquent sur le code existant, ou ils sont écrits au mauvais niveau : trop de doublures, trop couplés à l’implémentation, ou trop lents.',
    features: [
      'Analyse du code existant',
      'Identification des cas à tester',
      'Choix du niveau : unitaire, intégration ou fonctionnel',
      'Génération de tests PHPUnit',
      'Respect des conventions du projet',
      'Exécution des tests et revue critique du résultat',
      'Aucune modification du code métier',
    ],
    skills: ['symfony', 'doctrine', 'phpunit', 'mocking'],
    skillsNote: 'Quatre Skills de référence : l’architecture Symfony, Doctrine, la syntaxe PHPUnit et la stratégie de doublures.',
    env: ['PHP', 'Symfony', 'PHPUnit', 'Doctrine'],
    demo: {
      title: 'Générer le test d’une classe',
      inputLabel: 'src/Pricing/DiscountCalculator.php',
      inputLang: 'php',
      input: `final class DiscountCalculator
{
    public function apply(int $priceCents, int $percent): int
    {
        if ($percent < 0 || $percent > 100) {
            throw new \\InvalidArgumentException('Invalid percent');
        }

        return intdiv($priceCents * (100 - $percent), 100);
    }
}`,
      log: [
        'Classe pure, sans dépendance : test unitaire, aucune doublure',
        'Cas identifiés : nominal, bornes 0 et 100, arrondi, valeurs hors bornes',
        'Conventions du projet : data providers statiques, assertSame',
        'Génération du test',
      ],
      outputLabel: 'tests/Pricing/DiscountCalculatorTest.php',
      output: [
        {
          kind: 'code',
          lang: 'php',
          text: `final class DiscountCalculatorTest extends TestCase
{
    #[DataProvider('validDiscounts')]
    public function testApplyReturnsDiscountedPrice(int $price, int $percent, int $expected): void
    {
        self::assertSame($expected, (new DiscountCalculator())->apply($price, $percent));
    }

    public static function validDiscounts(): iterable
    {
        yield 'no discount' => [1000, 0, 1000];
        yield 'half price'  => [1000, 50, 500];
        yield 'free'        => [1000, 100, 0];
        yield 'rounds down' => [999, 10, 899];
    }

    #[DataProvider('invalidPercents')]
    public function testApplyRejectsOutOfRangePercent(int $percent): void
    {
        $this->expectException(\\InvalidArgumentException::class);

        (new DiscountCalculator())->apply(1000, $percent);
    }

    public static function invalidPercents(): iterable
    {
        yield 'negative' => [-1];
        yield 'over 100' => [101];
    }
}`,
        },
      ],
    },
  },
  {
    id: 'doctrine',
    name: 'MySQL / Doctrine Agent',
    category: 'dev',
    short: 'Du SQL à Doctrine, et au plan d’exécution',
    tagline: 'Passe du SQL à l’écosystème Doctrine, et repère ce qui ralentit une requête.',
    problem:
      'Une requête SQL juste ne se traduit pas toujours proprement en Doctrine, et les lenteurs (N+1, index manquants, pagination profonde) se cachent dans le détail.',
    features: [
      'Génération et analyse de requêtes SQL',
      'Conversion SQL vers Doctrine ORM',
      'Génération de QueryBuilder',
      'Aide à la création de Repository',
      'Analyse des performances SQL et des requêtes EXPLAIN',
      'Détection des problèmes N+1',
      'Conseils sur les index',
      'Aide à la pagination',
    ],
    skills: ['mysql-sql', 'doctrine-querybuilder', 'sql-performance'],
    skillsNote: 'Trois Skills : écrire le SQL, le traduire en Doctrine, puis en mesurer le coût.',
    env: ['MySQL / MariaDB', 'Doctrine ORM', 'SQL'],
    demo: {
      title: 'Du SQL au QueryBuilder',
      inputLabel: 'requête SQL',
      inputLang: 'sql',
      input: `SELECT o.*
FROM orders o
INNER JOIN customers c ON c.id = o.customer_id
WHERE c.country = 'FR'
  AND o.status = 'paid'
  AND o.created_at >= :since
ORDER BY o.created_at DESC
LIMIT 20 OFFSET 40;`,
      log: [
        'Lecture de la requête : 2 tables, 3 filtres, tri, pagination',
        'Correspondance avec les entités Order et Customer',
        'Construction du QueryBuilder',
        'Contrôle des performances',
      ],
      outputLabel: 'OrderRepository.php',
      output: [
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
          items: [
            'addSelect(\'c\') évite un N+1 si le client est affiché dans la liste.',
            'Index à tester : (status, created_at) sur orders.',
            'Un OFFSET élevé devient coûteux : prévoir une pagination par curseur au-delà de quelques milliers de lignes.',
          ],
        },
      ],
    },
  },
  {
    id: 'review',
    name: 'Code Review Agent',
    category: 'dev',
    short: 'Relecture de Merge Requests GitLab',
    tagline: 'Relit une Merge Request, ne signale que ce qui compte, et ne touche à rien.',
    problem:
      'Une relecture fatiguée laisse passer des bugs, et une relecture bavarde noie l’essentiel sous des remarques de style.',
    features: [
      'Analyse des modifications d’une Merge Request',
      'Bugs potentiels et régressions',
      'Problèmes de sécurité manifestes',
      'Mauvaises pratiques ayant un impact réel',
      'Problèmes de performance évidents',
      'Commentaires courts, classés CRITICAL, WARNING ou SUGGESTION',
    ],
    skills: [],
    rules: [
      'Ne modifie pas le code',
      'Ne pousse aucun commit',
      'Ne fusionne aucune MR',
      'Intervient à la demande, via un processus manuel',
    ],
    status:
      'Aujourd’hui, déclenchement manuel. L’intégration dans un workflow GitLab CI/CD est envisagée, pas encore en place.',
    env: ['GitLab'],
    demo: {
      title: 'Relire un diff',
      inputLabel: 'diff de la MR',
      inputLang: 'diff',
      input: ` public function export(Request $request): Response
 {
-    $rows = $this->repo->findBy(['team' => $this->getUser()->getTeam()]);
+    $sql = "SELECT * FROM logs WHERE team_id = " . $request->query->get('team');
+    $rows = $this->em->getConnection()->fetchAllAssociative($sql);
+    foreach ($rows as $row) {
+        $row['owner'] = $this->userRepo->find($row['owner_id']);
+    }
     return $this->json($rows);
 }`,
      log: [
        'Lecture du diff : 1 fichier, 5 lignes ajoutées, 1 supprimée',
        'Recherche de bugs, de régressions et de failles manifestes',
        'Tri par gravité, suppression des remarques sans impact',
      ],
      outputLabel: 'Commentaires',
      output: [
        { kind: 'finding', level: 'CRITICAL', line: 4, text: 'Injection SQL : le paramètre team est concaténé dans la requête. Utiliser un paramètre lié.' },
        { kind: 'finding', level: 'CRITICAL', line: 4, text: 'Contrôle d’accès : l’équipe vient de la requête et non de l’utilisateur connecté. On peut lire les logs d’une autre équipe.' },
        { kind: 'finding', level: 'WARNING', line: 6, text: 'Une requête par ligne (N+1), et $row est une copie : la valeur owner est perdue.' },
        { kind: 'finding', level: 'SUGGESTION', line: 5, text: 'Paginer l’export si la table logs est volumineuse.' },
        { kind: 'text', text: 'Aucun commit, aucune modification : l’agent commente seulement.' },
      ],
    },
  },
  {
    id: 'business',
    name: 'Business Agent',
    category: 'metier',
    short: 'De la demande métier au ticket',
    tagline: 'Transforme une demande floue en ticket exploitable, et rend les échanges entre métier et technique plus fluides.',
    problem:
      'Une demande métier arrive en une phrase, sans contexte ni critère d’acceptation. Le développeur doit deviner, et le ticket revient avec des questions.',
    features: [
      'Transformer une demande métier en ticket exploitable',
      'Structurer les besoins',
      'Découper un projet en tâches',
      'Aider à prioriser les demandes',
      'Préparer des comptes rendus',
      'Faciliter le suivi d’un projet',
    ],
    skills: [],
    env: [],
    demo: {
      title: 'Une demande métier devient un ticket',
      inputLabel: 'message reçu (exemple fictif)',
      inputLang: 'plain',
      input: `Bonjour, des clients se plaignent de ne plus retrouver leurs anciennes factures. Est-ce qu'on pourrait ajouter un truc pour les télécharger en PDF depuis leur compte ? Idéalement avant la fin du mois, merci !`,
      log: [
        'Besoin détecté : accès aux factures passées',
        'Acteur : le client, depuis son compte',
        'Échéance mentionnée : fin du mois',
        'Informations manquantes repérées, questions préparées',
      ],
      outputLabel: 'Ticket',
      output: [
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
          items: [
            'Le client connecté voit la liste de ses factures.',
            'Chaque facture se télécharge en PDF.',
            'Un client ne peut jamais accéder aux factures d’un autre.',
          ],
        },
        { kind: 'list', title: 'Tâches', items: ['Back : endpoint de liste et de téléchargement', 'Back : contrôle d’accès et tests', 'Front : page « Mes factures »'] },
        { kind: 'list', title: 'Questions pour le demandeur', items: ['Sur quelle période d’historique ?', 'Les factures existent-elles déjà en PDF ?'] },
      ],
    },
  },
  {
    id: 'seo',
    name: 'SEO Content Agent',
    category: 'metier',
    short: 'Mots-clés, plans, contenus, publication',
    tagline: 'Pilote la chaîne éditoriale SEO, de la recherche de mots-clés à la préparation de la publication.',
    problem:
      'Produire des contenus SEO demande de chercher, structurer, rédiger, vérifier puis publier. Chaque étape a son propre savoir-faire, et les enchaîner à la main prend du temps.',
    features: [
      'Recherche de mots-clés',
      'Analyse des opportunités et du positionnement',
      'Structuration d’articles',
      'Génération de contenus optimisés',
      'Analyse et amélioration de contenus existants',
      'Préparation à la publication via une API',
    ],
    skills: ['keyword-research', 'seo-writing', 'seo-analysis', 'seo-publishing'],
    skillsNote: 'Quatre Skills, un par étape de la chaîne éditoriale.',
    context:
      'Chez Digital Prisma Players, j’ai travaillé sur la génération de contenus SEO assistée par IA. Sur la même période, l’audience est passée d’environ 20 000 à plus de 300 000 visites mensuelles. C’est le résultat d’un travail d’équipe et de plusieurs leviers : l’IA n’en est pas l’unique cause.',
    env: ['API de publication'],
    demo: {
      title: 'Un mot-clé devient un plan d’article',
      inputLabel: 'mot-clé (exemple fictif)',
      inputLang: 'plain',
      input: `petit-déjeuner riche en protéines`,
      log: [
        'Intention de recherche : informationnelle, avec idées de recettes',
        'Recherche de mots-clés secondaires',
        'Structuration du plan',
        'Préparation de la publication (rien n’est envoyé dans cette démo)',
      ],
      outputLabel: 'Plan d’article',
      output: [
        {
          kind: 'kv',
          rows: [
            ['H1', 'Petit-déjeuner riche en protéines : 8 idées simples'],
            ['Méta-description', 'Des idées de petit-déjeuner riches en protéines, faciles à préparer, avec les quantités et les astuces pour tenir jusqu’au déjeuner.'],
            ['Mots-clés secondaires', 'recette protéinée, petit-déjeuner sans sucre, œufs, skyr'],
          ],
        },
        { kind: 'list', title: 'Plan', items: ['H2 Pourquoi miser sur les protéines le matin', 'H2 8 idées de petit-déjeuner', 'H2 Les erreurs à éviter', 'H2 Questions fréquentes'] },
        { kind: 'list', title: 'Maillage interne suggéré', items: ['Vers un article sur les recettes rapides', 'Vers un guide des aliments riches en protéines'] },
        { kind: 'text', text: 'Charge utile prête pour l’API de publication : non envoyée.' },
      ],
    },
  },
];
