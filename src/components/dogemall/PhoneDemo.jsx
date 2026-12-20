import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import '../../styles/dogemall.css';
import { DogFace, Icon } from './art.jsx';
import { AddPhotoSheet, BreedPage, Dogdex, PhotoViewer } from './Dogdex.jsx';
import { AchievementsPage, AlbumPage, Home, ProfileTab, SettingsPage } from './Me.jsx';
import { MapScreen } from './MapScreen.jsx';
import { PremiumPage } from './Premium.jsx';
import { AddFriendPage, FriendPage, FriendsTab, RequestsPage } from './Social.jsx';
import { DemoCtx, initialState, people, reducer } from './store.js';

const TABS = [
  ['home', 'Accueil', 'home'],
  ['dogdex', 'Dogdex', 'book'],
  ['map', 'Carte', 'map'],
  ['friends', 'Amis', 'users'],
  ['profile', 'Profil', 'user'],
];

const TOUR = [
  ['search', 'Cherchez une race dans le Dogdex, par exemple « corgi » ou « berger ».'],
  ['breed', 'Ouvrez une fiche et regardez ses caractéristiques.'],
  ['photo', 'Ajoutez une photo : la race est découverte, l’expérience grimpe.'],
  ['map', 'Ouvrez la carte, zoomez, touchez un repère.'],
  ['friend', 'Ajoutez ou retirez un ami.'],
  ['premium', 'Parcourez l’abonnement Premium (simulé, sans paiement).'],
];

const W = 388;
const H = 800;

function Page({ v }) {
  switch (v.t) {
    case 'breed':
      return <BreedPage id={v.id} />;
    case 'friend':
      return <FriendPage id={v.id} />;
    case 'requests':
      return <RequestsPage />;
    case 'addfriend':
      return <AddFriendPage />;
    case 'achievements':
      return <AchievementsPage />;
    case 'settings':
      return <SettingsPage />;
    case 'album':
      return <AlbumPage />;
    case 'premium':
      return <PremiumPage />;
    default:
      return null;
  }
}

export default function PhoneDemo() {
  const [s, dispatch] = useReducer(reducer, undefined, initialState);
  const [tab, setTab] = useState('home');
  const [stack, setStack] = useState([]);
  const [overlay, setOverlay] = useState(null);
  const [scale, setScale] = useState(1);
  const wrap = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const fit = () => setScale(Math.min(1, el.clientWidth / W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Les notifications disparaissent seules.
  useEffect(() => {
    if (!s.toasts.length) return undefined;
    const t = setTimeout(() => dispatch({ type: 'DISMISS', id: s.toasts[0].id }), 3200);
    return () => clearTimeout(t);
  }, [s.toasts]);

  const push = useCallback((v) => setStack((st) => [...st, v]), []);
  const pop = useCallback(() => setStack((st) => st.slice(0, -1)), []);
  const goTab = useCallback((t) => {
    setTab(t);
    setStack([]);
    setOverlay(null);
  }, []);
  const open = useCallback((o) => setOverlay(o), []);
  const close = useCallback(() => setOverlay(null), []);

  const sendRequest = useCallback((id) => {
    dispatch({ type: 'SEND', id });
    dispatch({ type: 'TOAST', text: `Demande envoyée à ${people[id].username}` });
    timers.current.push(
      setTimeout(() => {
        dispatch({ type: 'ACCEPTED', id });
        dispatch({ type: 'TOAST', text: `${people[id].username} a accepté (simulation)` });
      }, 1600),
    );
  }, []);

  const api = useMemo(() => ({ s, dispatch, push, pop, goTab, open, close, sendRequest }), [s, push, pop, goTab, open, close, sendRequest]);

  const top = stack[stack.length - 1];
  const ph = overlay && overlay.t === 'photo' ? overlay.photo || s.photos.find((p) => p.id === overlay.id) : null;
  const doneCount = TOUR.filter(([k]) => s.tour[k]).length;

  const reset = () => {
    dispatch({ type: 'RESET' });
    goTab('home');
  };

  return (
    <div className="dgd">
      <div className="dgd__phone-col" ref={wrap}>
        <div className="dgd__fit" style={{ width: W * scale, height: H * scale }}>
          <div className="dg-phone" style={{ width: W, height: H, transform: `scale(${scale})` }} role="region" aria-label="Simulation interactive de l’application mobile Dog’Em’All">
            <div
              className="dg-screen"
              onKeyDown={(e) => {
                if (e.key !== 'Escape') return;
                if (overlay) close();
                else if (stack.length) pop();
              }}
            >
              <div className="dg-sbar" aria-hidden="true">
                <span>9:41</span>
                <i className="dg-island" />
                <span>5G</span>
              </div>

              {!s.entered ? (
                <div className="dg-launch">
                  <div className="dg-launch__art">
                    <DogFace id={206} bg={false} title="Illustration d’un chien souriant" />
                  </div>
                  <h2>Dog’Em’All</h2>
                  <p>Démonstration interactive</p>
                  <button type="button" className="dg-btn dg-btn--pill" onClick={() => dispatch({ type: 'ENTER' })}>
                    Continuer
                  </button>
                  <small>Données fictives · aucune inscription · aucun serveur</small>
                </div>
              ) : (
                <DemoCtx.Provider value={api}>
                  <div className="dg-main">
                    <div className="dg-view" key={top ? `${top.t}${top.id ?? ''}` : tab}>
                      {top ? <Page v={top} /> : tab === 'home' ? <Home /> : tab === 'dogdex' ? <Dogdex /> : tab === 'map' ? <MapScreen /> : tab === 'friends' ? <FriendsTab /> : <ProfileTab />}
                    </div>
                    {!s.premium && (tab === 'dogdex' || tab === 'home') && !top && (
                      <button type="button" className="dg-ad" onClick={() => push({ t: 'premium' })}>
                        Espace publicitaire fictif · masqué avec Premium
                      </button>
                    )}
                  </div>
                  <nav className="dg-tabs" aria-label="Navigation de l’application">
                    {TABS.map(([k, l, ic]) => (
                      <button key={k} type="button" className={`dg-tab${tab === k ? ' is-on' : ''}`} aria-current={tab === k ? 'page' : undefined} onClick={() => goTab(k)}>
                        <span className="dg-tab__i">
                          <Icon name={ic} size={19} />
                          {k === 'friends' && s.incoming.length > 0 && <b>{s.incoming.length}</b>}
                        </span>
                        <span>{l}</span>
                      </button>
                    ))}
                  </nav>
                  {overlay && overlay.t === 'add' && <AddPhotoSheet breedId={overlay.breedId} />}
                  {ph && (
                    <PhotoViewer
                      photo={ph}
                      own={overlay.own !== false}
                      onOpenBreed={
                        stack[stack.length - 1]?.t === 'breed' && stack[stack.length - 1].id === ph.breedId
                          ? null
                          : () => {
                              close();
                              push({ t: 'breed', id: ph.breedId });
                            }
                      }
                    />
                  )}
                  <div className="dg-toasts" aria-live="polite">
                    {s.toasts.map((t) => (
                      <p key={t.id}>{t.text}</p>
                    ))}
                  </div>
                </DemoCtx.Provider>
              )}
              <i className="dg-home" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <aside className="dgd__side" aria-label="Guide de la démonstration">
        <h3>À essayer dans le téléphone</h3>
        <ol className="dgd__tour">
          {TOUR.map(([k, t]) => (
            <li key={k} className={s.tour[k] ? 'is-done' : ''}>
              <span aria-hidden="true">{s.tour[k] ? '✓' : '·'}</span>
              <span>
                {t}
                {s.tour[k] && <span className="sr-only"> (fait)</span>}
              </span>
            </li>
          ))}
        </ol>
        <p className="dgd__prog" aria-live="polite">{doneCount}/{TOUR.length} parcours essayés</p>
        <button type="button" className="dgd__reset" onClick={reset} disabled={!s.entered}>
          Réinitialiser la démonstration
        </button>
        <ul className="dgd__legend">
          <li>
            <strong>Fictif :</strong> utilisateur, amis, photos, dates et lieux.
          </li>
          <li>
            <strong>Aucun serveur :</strong> rien n’est envoyé, rien n’est enregistré ; tout disparaît au rechargement.
          </li>
          <li>
            <strong>Carte :</strong> fond OpenStreetMap, aucune position réelle n’est demandée.
          </li>
        </ul>
      </aside>
    </div>
  );
}
