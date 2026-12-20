import { createContext, useContext } from 'react';
import { breeds } from '../../data/dogemall/breeds.js';
import { ACHIEVEMENTS, DIRECTORY, FRIENDS, INCOMING, ME, MISSIONS, SPOTS, START_PHOTOS, levelFromXp, spotById } from '../../data/dogemall/seed.js';

export const breedById = Object.fromEntries(breeds.map((b) => [b.id, b]));
export const people = Object.fromEntries([...FRIENDS, ...INCOMING, ...DIRECTORY].map((p) => [p.id, p]));

export const todayISO = () => new Date().toISOString().slice(0, 10);
export const fmtDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
export const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function initialState() {
  return {
    entered: false,
    photos: START_PHOTOS.map(([breedId, date, spot, title], i) => ({ id: `p${i}`, breedId, date, spot, title, variant: i % 4, gear: null })),
    favs: [174, 206, 246],
    friends: FRIENDS.map((f) => f.id),
    incoming: INCOMING.map((r) => r.id),
    pending: [],
    premium: false,
    featured: ['c1', 'c2', 'c3'],
    title: 'Collectionneur',
    xp: ME.startXp,
    mission: { m1: 0, m2: 0, m3: 0 },
    claimed: {},
    settings: { notifs: true, friendsCanView: true },
    toasts: [],
    tour: {},
    seq: 1,
    cursor: 0,
  };
}

export function statsOf(s) {
  const races = new Set(s.photos.map((p) => p.breedId)).size;
  const cities = new Set(s.photos.filter((p) => p.spot).map((p) => spotById[p.spot].city));
  return { races, photos: s.photos.length, friends: s.friends.length, cities: cities.size, cityList: [...cities], level: levelFromXp(s.xp).level };
}

// Badges : succès (conditions sur les statistiques) + badges géographiques (un par ville découverte).
export function badgesOf(s) {
  const st = statsOf(s);
  const ach = ACHIEVEMENTS.map((a) => ({ ...a, kind: 'achievement', got: st[a.stat] >= a.n, progress: Math.min(st[a.stat], a.n) }));
  const geo = st.cityList.map((c) => ({ id: `geo:${c}`, kind: 'geo', cat: 'Géographie', title: c, titre: null, desc: `Première photo prise à ${c} (lieu fictif).`, got: true, n: 1, progress: 1 }));
  return [...ach, ...geo];
}

export const discovered = (s) => new Set(s.photos.map((p) => p.breedId));

function withToasts(prev, next) {
  if (prev === next) return next;
  const out = [];
  const before = new Set(badgesOf(prev).filter((b) => b.got).map((b) => b.id));
  badgesOf(next).forEach((b) => b.got && !before.has(b.id) && out.push(`Succès débloqué : ${b.title}`));
  const l0 = levelFromXp(prev.xp).level;
  const l1 = levelFromXp(next.xp).level;
  if (l1 > l0) out.push(`Niveau ${l1} atteint`);
  if (!out.length) return next;
  let seq = next.seq;
  const add = out.map((text) => ({ id: seq++, text }));
  return { ...next, seq, toasts: [...next.toasts, ...add].slice(-3) };
}

function inner(s, a) {
  switch (a.type) {
    case 'ENTER':
      return { ...s, entered: true };
    case 'RESET':
      return { ...initialState(), entered: true };
    case 'TOUR':
      return { ...s, tour: { ...s.tour, [a.k]: true } };
    case 'ADD_PHOTO': {
      const own = s.photos.filter((p) => p.breedId === a.breedId).length;
      if (!s.premium && own >= 1) return s; // Freemium : une photo par race
      if (own >= 2) return s; // l'application affiche deux emplacements par race
      const isNew = own === 0;
      const spot = SPOTS[s.cursor % SPOTS.length].id;
      const photo = { id: `n${s.seq}`, breedId: a.breedId, date: todayISO(), spot, title: (a.title || '').slice(0, 20), variant: a.variant, gear: s.premium ? a.gear : null };
      return {
        ...s,
        seq: s.seq + 1,
        cursor: s.cursor + 1,
        photos: [photo, ...s.photos],
        xp: s.xp + (isNew ? 30 : 10),
        mission: { ...s.mission, m1: s.mission.m1 + 1, m2: s.mission.m2 + (isNew ? 1 : 0) },
        tour: { ...s.tour, photo: true },
      };
    }
    case 'DELETE_PHOTO':
      return { ...s, photos: s.photos.filter((p) => p.id !== a.id) };
    case 'FAV':
      return { ...s, favs: s.favs.includes(a.id) ? s.favs.filter((x) => x !== a.id) : [...s.favs, a.id] };
    case 'ACCEPT':
      return { ...s, incoming: s.incoming.filter((x) => x !== a.id), friends: [...s.friends, a.id], tour: { ...s.tour, friend: true } };
    case 'DECLINE':
      return { ...s, incoming: s.incoming.filter((x) => x !== a.id) };
    case 'SEND':
      return s.pending.includes(a.id) || s.friends.includes(a.id) ? s : { ...s, pending: [...s.pending, a.id], tour: { ...s.tour, friend: true } };
    case 'ACCEPTED':
      return s.pending.includes(a.id) ? { ...s, pending: s.pending.filter((x) => x !== a.id), friends: [...s.friends, a.id] } : s;
    case 'REMOVE':
      return { ...s, friends: s.friends.filter((x) => x !== a.id), tour: { ...s.tour, friend: true } };
    case 'VISIT':
      return s.mission.m3 ? s : { ...s, mission: { ...s.mission, m3: 1 } };
    case 'CLAIM': {
      const m = MISSIONS.find((x) => x.id === a.id);
      if (!m || s.claimed[a.id] || s.mission[a.id] < m.n) return s;
      return { ...s, xp: s.xp + m.xp, claimed: { ...s.claimed, [a.id]: true } };
    }
    case 'FEATURE': {
      if (s.featured.includes(a.id)) return { ...s, featured: s.featured.filter((x) => x !== a.id) };
      if (s.featured.length >= 5) return { ...s, toasts: [...s.toasts, { id: s.seq, text: 'Tu peux afficher au maximum 5 badges.' }].slice(-3), seq: s.seq + 1 };
      return { ...s, featured: [...s.featured, a.id] };
    }
    case 'TITLE':
      return { ...s, title: a.title };
    case 'PREMIUM':
      return { ...s, premium: a.on, tour: a.on ? { ...s.tour, premium: true } : s.tour, toasts: [...s.toasts, { id: s.seq, text: a.on ? 'Premium activé (démonstration)' : 'Retour à la formule Freemium' }].slice(-3), seq: s.seq + 1 };
    case 'SETTING':
      return { ...s, settings: { ...s.settings, [a.k]: a.v } };
    case 'TOAST':
      return { ...s, toasts: [...s.toasts, { id: s.seq, text: a.text }].slice(-3), seq: s.seq + 1 };
    case 'DISMISS':
      return { ...s, toasts: s.toasts.filter((t) => t.id !== a.id) };
    default:
      return s;
  }
}

export const reducer = (s, a) => withToasts(s, inner(s, a));

export const DemoCtx = createContext(null);
export const useDemo = () => useContext(DemoCtx);
