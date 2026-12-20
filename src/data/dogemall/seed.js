// Données 100 % fictives de la démonstration Dog'Em'All.
// Aucun lien avec l'application réelle, ses comptes ou ses utilisateurs : noms, dates et lieux sont inventés.
// Les lieux sont de grands parcs publics servant de décor ; aucune position réelle n'est lue.

export const SPOTS = [
  { id: 'lux', city: 'Paris', place: 'Jardin du Luxembourg', lat: 48.8462, lng: 2.3372 },
  { id: 'hyd', city: 'Londres', place: 'Hyde Park', lat: 51.5073, lng: -0.1657 },
  { id: 'ret', city: 'Madrid', place: 'Parc du Retiro', lat: 40.4153, lng: -3.6844 },
  { id: 'tie', city: 'Berlin', place: 'Tiergarten', lat: 52.5145, lng: 13.3501 },
  { id: 'est', city: 'Lisbonne', place: 'Jardim da Estrela', lat: 38.7139, lng: -9.1598 },
  { id: 'von', city: 'Amsterdam', place: 'Vondelpark', lat: 52.3579, lng: 4.8686 },
  { id: 'cit', city: 'Barcelone', place: 'Parc de la Ciutadella', lat: 41.3888, lng: 2.1869 },
  { id: 'mon', city: 'Montréal', place: 'Parc du Mont-Royal', lat: 45.5048, lng: -73.5878 },
  { id: 'cen', city: 'New York', place: 'Central Park', lat: 40.7829, lng: -73.9654 },
  { id: 'yoy', city: 'Tokyo', place: 'Parc de Yoyogi', lat: 35.6716, lng: 139.6949 },
  { id: 'tet', city: 'Lyon', place: 'Parc de la Tête d’Or', lat: 45.777, lng: 4.853 },
  { id: 'cin', city: 'Bruxelles', place: 'Parc du Cinquantenaire', lat: 50.8408, lng: 4.3931 },
];
export const spotById = Object.fromEntries(SPOTS.map((s) => [s.id, s]));

export const ME = {
  username: 'marcheur_demo',
  bio: 'Profil fictif créé pour la démonstration. Aucune donnée réelle.',
  startXp: 1340, // niveau 7, 140 XP dans le niveau
  streak: 6,
};

// [breedId, date ISO, spotId | null, titre]
export const START_PHOTOS = [
  [174, '2026-02-08', 'lux', 'Balade du dimanche'],
  [206, '2026-02-21', 'hyd', 'Petites pattes'],
  [18, '2026-03-02', null, ''],
  [143, '2026-03-15', 'von', 'Reflets dorés'],
  [57, '2026-03-29', 'cit', ''],
  [22, '2026-04-04', null, ''],
  [155, '2026-04-18', 'mon', 'Regard bleu'],
  [246, '2026-04-26', 'yoy', 'Le sourire'],
  [222, '2026-05-09', null, ''],
  [102, '2026-05-17', 'ret', 'Tout petit'],
  [52, '2026-05-30', null, ''],
  [63, '2026-06-06', 'tie', ''],
  [109, '2026-06-20', 'est', 'Oreilles au vent'],
  [114, '2026-06-28', null, ''],
  [230, '2026-07-05', null, ''],
  [247, '2026-07-19', 'tet', ''],
  [285, '2026-07-27', null, ''],
  [279, '2026-08-08', 'cen', 'Pelage neige'],
  [5, '2026-08-16', null, ''],
  [37, '2026-08-23', 'cin', ''],
  [58, '2026-09-01', null, ''],
  [116, '2026-09-12', null, ''],
  [188, '2026-09-20', 'lux', ''],
  [234, '2026-09-27', null, ''],
  [236, '2026-10-04', 'von', 'Sourire blanc'],
  [260, '2026-10-11', null, ''],
  [276, '2026-10-24', null, ''],
  [280, '2026-11-02', 'hyd', ''],
  [160, '2026-11-14', null, ''],
  [82, '2026-11-22', 'ret', ''],
  [46, '2026-12-01', null, ''],
  [81, '2026-12-09', 'tet', ''],
];

export const FRIENDS = [
  {
    id: 'f1', username: 'mina_corgi', level: 12, title: 'Grande exploratrice', visible: true, hue: 28,
    bio: 'Chasseuse de petites pattes. Toujours un biscuit dans la poche.',
    breeds: [206, 174, 143, 57, 246, 52, 18, 222, 155, 24, 62, 120, 160, 82, 236, 114],
    photos: [[206, '2026-10-02', 'lux'], [57, '2026-10-19', 'ret'], [246, '2026-11-05', 'yoy'], [236, '2026-11-30', 'cen']],
  },
  {
    id: 'f2', username: 'tomas_b', level: 8, title: 'Collectionneur', visible: true, hue: 210,
    bio: 'Photographe du dimanche, spécialiste des grands chiens.',
    breeds: [234, 58, 116, 230, 188, 63, 22, 174, 118, 120],
    photos: [[234, '2026-09-14', 'tie'], [58, '2026-10-08', 'cin'], [188, '2026-11-11', 'mon']],
  },
  {
    id: 'f3', username: 'lea_biscotte', level: 5, title: 'Curieux du coin', visible: true, hue: 340,
    bio: 'Biscotte, ma bichonne, me fait rencontrer tout le quartier.',
    breeds: [46, 44, 285, 247, 81, 102, 109],
    photos: [[46, '2026-10-21', 'von'], [247, '2026-11-18', 'est']],
  },
  {
    id: 'f4', username: 'ines_pug', level: 15, title: 'Légende du Dogdex', visible: false, hue: 150,
    bio: 'Profil réservé aux amis proches.',
    breeds: [222, 81, 57, 76, 247, 102],
    photos: [],
  },
  {
    id: 'f5', username: 'karim_husky', level: 9, title: 'Globe-trotter', visible: true, hue: 190,
    bio: 'Une ville, un parc, une nouvelle race.',
    breeds: [155, 236, 188, 249, 5, 246, 114, 143, 276],
    photos: [[155, '2026-08-30', 'hyd'], [5, '2026-09-26', 'yoy'], [276, '2026-11-03', 'lux']],
  },
];

export const INCOMING = [
  { id: 'r1', username: 'noa_walks', level: 3, hue: 50, bio: 'Nouvelle sur Dog’Em’All, je commence ma collection.', breeds: [18, 174, 222], photos: [[174, '2026-12-02', 'cit']] },
  { id: 'r2', username: 'sam_labrador', level: 6, hue: 100, bio: 'Un labrador, mille rencontres.', breeds: [174, 143, 22, 160, 52], photos: [[174, '2026-11-25', 'tet']] },
];

// Annuaire fictif pour « Ajouter un ami » : seuls ces noms existent dans la démonstration.
export const DIRECTORY = [
  { id: 'd1', username: 'rocco_golden', level: 10, hue: 40, bio: 'Golden retriever à plein temps.', breeds: [143, 174, 217, 109], photos: [[143, '2026-11-09', 'von']] },
  { id: 'd2', username: 'jade_husky', level: 7, hue: 200, bio: 'Les yeux bleus, c’est ma spécialité.', breeds: [155, 249, 236, 188], photos: [[155, '2026-10-30', 'mon']] },
  { id: 'd3', username: 'oscar_bouledogue', level: 4, hue: 12, bio: 'Ronfleurs et fiers de l’être.', breeds: [57, 76, 222], photos: [[57, '2026-11-12', 'est']] },
  { id: 'd4', username: 'pixel_pepper', level: 11, hue: 290, bio: 'Chiens de berger, tous les jours.', breeds: [22, 23, 52, 37, 245, 24], photos: [[52, '2026-11-20', 'tie']] },
];

// Succès : même structure que la table réelle (titre, catégorie, condition, titre de profil).
export const ACHIEVEMENTS = [
  { id: 'c1', cat: 'Collection', title: 'Première rencontre', titre: 'Nouvelle recrue', desc: 'Ajouter une première photo de chien.', stat: 'races', n: 1 },
  { id: 'c2', cat: 'Collection', title: 'Curieux', titre: 'Curieux du coin', desc: 'Découvrir 5 races.', stat: 'races', n: 5 },
  { id: 'c3', cat: 'Collection', title: 'Collectionneur', titre: 'Collectionneur', desc: 'Découvrir 25 races.', stat: 'races', n: 25 },
  { id: 'c4', cat: 'Collection', title: 'Grand explorateur', titre: 'Grand explorateur', desc: 'Découvrir 50 races.', stat: 'races', n: 50 },
  { id: 'c5', cat: 'Collection', title: 'Légende du Dogdex', titre: 'Légende du Dogdex', desc: 'Découvrir 100 races.', stat: 'races', n: 100 },
  { id: 'p1', cat: 'Photos', title: 'Photographe', titre: 'Photographe', desc: 'Ajouter 10 photos.', stat: 'photos', n: 10 },
  { id: 'p2', cat: 'Photos', title: 'Album bien rempli', titre: 'Archiviste', desc: 'Ajouter 30 photos.', stat: 'photos', n: 30 },
  { id: 's1', cat: 'Social', title: 'Premier ami', titre: 'Sociable', desc: 'Avoir 1 ami.', stat: 'friends', n: 1 },
  { id: 's2', cat: 'Social', title: 'Meute', titre: 'Ami des chiens', desc: 'Avoir 5 amis.', stat: 'friends', n: 5 },
  { id: 'g1', cat: 'Voyage', title: 'Trois villes', titre: 'Promeneur', desc: 'Rencontrer des chiens dans 3 villes.', stat: 'cities', n: 3 },
  { id: 'g2', cat: 'Voyage', title: 'Globe-trotter', titre: 'Globe-trotter', desc: 'Rencontrer des chiens dans 8 villes.', stat: 'cities', n: 8 },
  { id: 'l1', cat: 'Progression', title: 'Niveau 10', titre: 'Dresseur confirmé', desc: 'Atteindre le niveau 10.', stat: 'level', n: 10 },
];

// Missions quotidiennes : issues du concept initial (non vérifiées dans le code de l'application).
export const MISSIONS = [
  { id: 'm1', label: 'Ajouter une photo', n: 1, xp: 20 },
  { id: 'm2', label: 'Découvrir 2 nouvelles races', n: 2, xp: 40 },
  { id: 'm3', label: 'Rendre visite au profil d’un ami', n: 1, xp: 10 },
];

export const xpForLevel = (l) => 100 + (l - 1) * 40;
export function levelFromXp(total) {
  let level = 1;
  let rest = total;
  while (rest >= xpForLevel(level)) {
    rest -= xpForLevel(level);
    level += 1;
  }
  return { level, inLevel: rest, toNext: xpForLevel(level) };
}

export const PLAN_ROWS = [
  ['Photos par race', 'Une', 'Illimitées'],
  ['Filtres canins', 'Non', 'Oui'],
  ['Publicités', 'Oui', 'Non'],
  ['Carte mondiale des rencontres', 'Non', 'Oui'],
];

export const CHECKOUT_STEPS = [
  ['Création de la session', 'Fonction serveur create-checkout-session : session Stripe en mode abonnement.'],
  ['Paiement chez Stripe', 'Ici simulé : aucune carte demandée, aucun paiement, aucun appel à Stripe.'],
  ['Notification serveur', 'Fonction stripe-webhook : checkout.session.completed, puis customer.subscription.* et invoice.paid.'],
  ['Droits mis à jour', 'La table entitlements passe en plan « premium » actif ; l’application relit ce droit.'],
];
