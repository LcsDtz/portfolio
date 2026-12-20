// Présentation technique de Dog'Em'All. Chaque élément a été vérifié dans le code de l'application mobile
// (dépôt privé) au moment de la rédaction ; ce qui ne l'a pas été est classé séparément dans `concept`.

export const features = [
  ['Navigation multi-écrans', 'React Navigation (pile native), huit écrans : accueil, connexion, inscription, Dogdex, fiche race, profil, profil d’un ami, succès.'],
  ['Dogdex et collection', 'Catalogue de 289 races stocké en local (SQLite), liste paginée, recherche par nom, tri, favoris ; une race est « découverte » dès qu’elle a une photo.'],
  ['Photos et album', 'Prise de vue ou galerie, titre court, géolocalisation à l’ajout, stockage privé par utilisateur (Supabase Storage, URL signées).'],
  ['Profils et progression', 'Niveaux et expérience, titres, badges de succès et badges géographiques par pays et par ville, calculés dans la base (fonctions SQL et déclencheurs).'],
  ['Amis', 'Demandes, acceptation, refus, blocage et visibilité du profil, avec les règles portées par des fonctions SQL et des politiques d’accès par ligne (RLS).'],
  ['Carte', 'Photos géolocalisées affichées sur une carte native (react-native-maps), avec ouverture de la photo depuis le repère.'],
  ['Abonnement Stripe', 'Côté serveur : fonctions Edge pour la session Checkout, l’intention d’abonnement et le webhook, plus une table de droits. Le SDK Stripe est initialisé dans l’application ; le parcours d’achat n’est pas encore relié à un écran dans le code actuel.'],
];

export const stack = [
  ['Application', ['React Native 0.81', 'Expo SDK 54', 'TypeScript', 'React Navigation']],
  ['Données', ['SQLite local (expo-sqlite)', 'AsyncStorage', 'Supabase : Postgres, Auth, Storage', 'Fonctions SQL (RPC) et RLS']],
  ['Paiement', ['Stripe (SDK React Native)', 'Fonctions Edge Supabase (Deno)', 'Webhook signé']],
  ['Natif', ['expo-image-picker', 'expo-location', 'react-native-maps', 'expo-file-system']],
];

export const concept = [
  'Missions quotidiennes',
  'Filtres photo canins',
  'Publicités de la formule gratuite',
  'Carte mondiale réservée à Premium',
  'Limite d’une photo par race en Freemium',
  'Navigation par onglets (l’application navigue par écrans empilés)',
  'Filtres par statut et par taille dans le Dogdex',
];

export const skills = [
  ['Développement mobile', 'Application iOS / Android unique, avec capteurs et permissions (caméra, galerie, position).'],
  ['React Native et Expo', 'Projet Expo en TypeScript, modules natifs et configuration.'],
  ['Architecture applicative', 'Séparation écrans, hooks de données et services ; règles métier côté base.'],
  ['Services externes', 'Supabase et Stripe, avec secrets uniquement côté serveur.'],
  ['Gestion de données', 'Données locales et distantes, droits par ligne, stockage de fichiers privés.'],
  ['Gestion d’état', 'Hooks dédiés dans l’application ; réducteur unique dans la démonstration.'],
  ['Cartographie', 'Carte native dans l’application, carte Leaflet dans la démonstration.'],
  ['Interfaces interactives', 'Démonstration web jouable, responsive, au clavier comme au toucher.'],
];
