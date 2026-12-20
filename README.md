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
| `projects.js`    | Autres projets                                       |

Pour afficher GitHub ou LinkedIn dans la section Contact, renseigner `github` / `linkedin` dans `site.js`.
Pour mettre à jour le CV, remplacer `public/CV_Lucas_Dentz.pdf`.

## Démonstrations des agents

Les démonstrations sont **simulées côté navigateur** : aucun modèle d'IA n'est appelé et aucune clé n'est nécessaire.
Le site l'indique clairement à chaque démo.

## Illustrations

- Les croquis des agents, des projets et du schéma de méthode sont des composants React dans `src/assets/illustrations/`.
- Le cerveau du hero est généré de façon déterministe : `npm run gen:brain` (script `scripts/gen-brain.mjs`).

## Déploiement (Vercel)

Après le premier déploiement, remplacer `%SITE_URL%` par l'URL publique dans `index.html`, `public/robots.txt`
et `public/sitemap.xml`, puis redéployer.
