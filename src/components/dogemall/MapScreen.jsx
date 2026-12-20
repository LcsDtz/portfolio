import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { spotById } from '../../data/dogemall/seed.js';
import { Icon, PhotoScene } from './art.jsx';
import { Bar, Chip } from './parts.jsx';
import { breedById, fmtDate, people, useDemo } from './store.js';

// Leaflet n'est chargé qu'à l'ouverture de l'onglet Carte.
const LeafletMap = lazy(() => import('./LeafletMap.jsx'));

// Décale légèrement les repères d'un même parc pour qu'ils ne se superposent pas.
const jitter = (id, n) => {
  let h = 0;
  for (const c of `${id}`) h = (h * 31 + c.charCodeAt(0)) | 0;
  const a = (Math.abs(h) % 360) * (Math.PI / 180);
  return [Math.sin(a) * 0.0035 * (1 + (n % 3)), Math.cos(a) * 0.005 * (1 + (n % 3))];
};

export function MapScreen() {
  const { s, dispatch, push } = useDemo();
  const [mode, setMode] = useState('mine');
  const [sel, setSel] = useState(null);

  const markers = useMemo(() => {
    const mine = s.photos
      .filter((p) => p.spot)
      .map((p, i) => {
        const sp = spotById[p.spot];
        const [dy, dx] = jitter(p.id, i);
        return { id: p.id, kind: 'mine', lat: sp.lat + dy, lng: sp.lng + dx, photo: p, owner: 'Vous', label: `${breedById[p.breedId].name}, ${sp.city}` };
      });
    if (mode === 'mine') return mine;
    const theirs = s.friends.flatMap((fid) => {
      const f = people[fid];
      return f.visible === false ? [] : f.photos.map(([breedId, date, spot], i) => {
        const sp = spotById[spot];
        const [dy, dx] = jitter(`${fid}${i}`, i + 1);
        return { id: `${fid}-${i}`, kind: 'friend', lat: sp.lat + dy, lng: sp.lng + dx, photo: { id: `${fid}-${i}`, breedId, date, spot, variant: i, title: '', gear: null }, owner: f.username, label: `${breedById[breedId].name}, ${sp.city}` };
      });
    });
    return [...mine, ...theirs];
  }, [s.photos, s.friends, mode]);

  const picked = markers.find((m) => m.id === sel) || null;
  const onSelect = useCallback(
    (id) => {
      setSel(id);
      dispatch({ type: 'TOUR', k: 'map' });
    },
    [dispatch],
  );
  const wantWorld = () => (s.premium ? setMode('world') : setMode('locked'));

  return (
    <>
      <Bar title="CARTE" count={`${markers.length}`} />
      <div className="dg-chips" role="group" aria-label="Rencontres affichées">
        <Chip on={mode === 'mine'} onClick={() => { setMode('mine'); setSel(null); }}>
          Mes rencontres
        </Chip>
        <Chip on={mode === 'world' || mode === 'locked'} onClick={() => { setSel(null); wantWorld(); }}>
          {!s.premium && <Icon name="lock" size={11} />} Carte mondiale
        </Chip>
      </div>
      <div className="dg-mapwrap">
        <Suspense fallback={<p className="dg-empty">Chargement de la carte…</p>}>
          <LeafletMap markers={mode === 'locked' ? markers.filter((m) => m.kind === 'mine') : markers} selectedId={sel} onSelect={onSelect} mode={mode} />
        </Suspense>
        {mode === 'locked' && (
          <div className="dg-lock" role="alert">
            <Icon name="lock" size={22} />
            <p>La carte mondiale, avec les rencontres de vos amis, fait partie de la formule Premium.</p>
            <button type="button" className="dg-btn" onClick={() => { setMode('mine'); push({ t: 'premium' }); }}>
              Voir Premium
            </button>
            <button type="button" className="dg-link" onClick={() => setMode('mine')}>
              Revenir à mes rencontres
            </button>
          </div>
        )}
        {picked && (
          <aside className="dg-pick" aria-label="Fiche de la rencontre">
            <div className="dg-pick__img">
              <PhotoScene breedId={picked.photo.breedId} variant={picked.photo.variant} gear={picked.photo.gear} label={`Photo de ${breedById[picked.photo.breedId].name}`} />
            </div>
            <div className="dg-pick__txt">
              <strong>{breedById[picked.photo.breedId].name}</strong>
              <span>{fmtDate(picked.photo.date)}</span>
              <span>
                {spotById[picked.photo.spot].place}, {spotById[picked.photo.spot].city}
              </span>
              <span className="dg-pick__own">{picked.kind === 'friend' ? `Rencontre de ${picked.owner}` : 'Votre rencontre'} · lieu fictif</span>
              <button type="button" className="dg-link" onClick={() => push({ t: 'breed', id: picked.photo.breedId })}>
                Voir la race
              </button>
            </div>
            <button type="button" className="dg-bar__btn dg-pick__x" onClick={() => setSel(null)} aria-label="Fermer la fiche">
              <Icon name="close" size={16} />
            </button>
          </aside>
        )}
      </div>
    </>
  );
}
