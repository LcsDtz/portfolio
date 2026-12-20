# Portfolio — Lucas Dentz

« Oui, c'est 100% IA. » Portfolio d'un développeur PHP / Symfony qui conçoit des agents IA spécialisés.
React + Vite, CSS sans framework, illustrations SVG originales (style Minimal Pencil × Dotwork).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
```

Node 20.11 ou plus récent.

## Modifier le contenu

Tout le contenu est dans `src/data/` :

| Fichier          | Contenu                                              |
| ---------------- | ---------------------------------------------------- |
| `site.js`        | Coordonnées, navigation, stack, **liens GitHub / LinkedIn** |
| `agents.js`      | Les six agents, leurs Skills et leurs démonstrations |
| `experiences.js` | Parcours et formations (source : le CV)              |
| `projects.js`    | Autres projets (dont le bot Twitch)                  |
| `repos.js`       | Dépôts GitHub **publics** des agents (liens « Consulter le code source ») |
| `seoDemo.js`     | Données de la démo SEO, **générées** (ne pas éditer à la main) |
| `workspace.js`   | Scénarios du prototype « Un seul espace » (écrits à l'avance) |

Pour afficher GitHub ou LinkedIn dans la section Contact, renseigner `github` / `linkedin` dans `site.js`.
Pour mettre à jour le CV, remplacer `public/CV_Lucas_Dentz.pdf`.
N'ajouter un agent à `repos.js` que si son dépôt est réellement public.

## Démonstrations des agents

Aucun modèle d'IA n'est appelé dans le navigateur et aucune clé n'est nécessaire. Le site l'indique à chaque démo.

- **Agents (Git, Symfony Test, MySQL/Doctrine, Code Review, Business)** : démonstrations simulées, écrites à la main.
- **SEO Content Agent** : rejeu de deux réponses **réelles** de l'agent (analyse, plan, article rédigé, vérification),
  enregistrées puis converties en données. Pour les régénérer depuis le dépôt de l'agent :
  `npm run gen:seo -- <chemin vers seo-content-agent>`.
- **Espace multi-agents** : prototype d'interface entièrement simulé. Les réponses sont écrites à l'avance et la répartition
  du mode « Tous les agents » est fictive : il n'y a aucune orchestration réelle entre agents.

## Démonstration Dog'Em'All

La section « Mobile » embarque une simulation React autonome d'une application mobile dont le code source est privé.

- Code : `src/components/dogemall/`, données fictives dans `src/data/dogemall/`.
- Aucun appel réseau vers un service du projet : pas de Supabase, pas de Stripe, pas de géolocalisation. Les photos sont des illustrations SVG générées.
- Le catalogue de races (noms, poids, tailles, origines, caractère, descriptions) est généré, sans images, par `npm run gen:dogemall -- <chemin vers dogs.json>` (script `scripts/gen-dogemall-breeds.mjs`). Le résultat est versionné : relancer le script n'est utile que pour le mettre à jour.
- La carte utilise Leaflet et les tuiles OpenStreetMap (aucune clé d'API). Le navigateur du visiteur charge donc des tuiles depuis OpenStreetMap quand il ouvre l'onglet Carte.
- Le parcours Premium est une chronologie simulée : aucun formulaire de carte, aucun paiement, Stripe n'est jamais appelé.
- Le dépôt du projet n'est ni lié ni cité : ne jamais y ajouter de lien.

## Illustrations

- Les croquis des agents, des projets et du schéma de méthode sont des composants React dans `src/assets/illustrations/`.
- Le cerveau du hero est généré de façon déterministe : `npm run gen:brain` (script `scripts/gen-brain.mjs`).

## Déploiement (Vercel)

Après le premier déploiement, remplacer `%SITE_URL%` par l'URL publique dans `index.html`, `public/robots.txt`
et `public/sitemap.xml`, puis redéployer.
