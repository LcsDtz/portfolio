import { useEffect, useMemo, useState } from 'react';
import { breeds, TOTAL_BREEDS } from '../../data/dogemall/breeds.js';
import { SPOTS, spotById } from '../../data/dogemall/seed.js';
import { DogFace, Icon, PhotoScene } from './art.jsx';
import { Bar, Chip, Tag } from './parts.jsx';
import { breedById, discovered, fmtDate, norm, useDemo } from './store.js';

const SIZES = [['s', 'Petite'], ['m', 'Moyenne'], ['l', 'Grande']];
const STATUS = [['all', 'Toutes'], ['yes', 'Découvertes'], ['no', 'À découvrir'], ['fav', 'Favoris']];
const GEARS = [[null, 'Aucun'], ['glasses', 'Lunettes'], ['crown', 'Couronne'], ['hearts', 'Cœurs']];
const PAGE = 51;

export function Dogdex() {
  const { s, dispatch, push } = useDemo();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [size, setSize] = useState(null);
  const [asc, setAsc] = useState(true);
  const [limit, setLimit] = useState(PAGE);
  const disc = useMemo(() => discovered(s), [s.photos]);

  const list = useMemo(() => {
    const nq = norm(q.trim());
    const out = breeds.filter((b) => {
      if (nq && !norm(b.name).includes(nq)) return false;
      if (size && b.size !== size) return false;
      if (status === 'yes') return disc.has(b.id);
      if (status === 'no') return !disc.has(b.id);
      if (status === 'fav') return s.favs.includes(b.id);
      return true;
    });
    out.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    return asc ? out : out.reverse();
  }, [q, status, size, asc, disc, s.favs]);

  useEffect(() => setLimit(PAGE), [q, status, size, asc]);
  useEffect(() => {
    if (q.trim().length >= 2) dispatch({ type: 'TOUR', k: 'search' });
  }, [q, dispatch]);

  const onScroll = (e) => {
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight > el.scrollHeight - 320) setLimit((l) => Math.min(l + PAGE, list.length));
  };

  return (
    <>
      <Bar
        title="DOGDEX"
        count={`${disc.size}/${TOTAL_BREEDS}`}
        right={
          <button type="button" className="dg-bar__btn" aria-label={asc ? 'Trier de Z à A' : 'Trier de A à Z'} onClick={() => setAsc((v) => !v)}>
            <Icon name="sort" size={18} />
          </button>
        }
      />
      <div className="dg-search">
        <Icon name="search" size={16} />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une race…" aria-label="Rechercher une race" autoComplete="off" autoCorrect="off" spellCheck="false" />
      </div>
      <div className="dg-chips" role="group" aria-label="Filtrer par statut">
        {STATUS.map(([k, l]) => (
          <Chip key={k} on={status === k} onClick={() => setStatus(k)}>
            {l}
          </Chip>
        ))}
      </div>
      <div className="dg-chips" role="group" aria-label="Filtrer par taille">
        {SIZES.map(([k, l]) => (
          <Chip key={k} on={size === k} onClick={() => setSize(size === k ? null : k)}>
            {l}
          </Chip>
        ))}
      </div>
      <div className="dg-scroll" onScroll={onScroll}>
        {list.length === 0 ? (
          <p className="dg-empty">Aucune race ne correspond. Essayez un autre nom ou retirez un filtre.</p>
        ) : (
          <>
            <p className="dg-count">{list.length} race{list.length > 1 ? 's' : ''}</p>
            <ul className="dg-grid">
              {list.slice(0, limit).map((b) => {
                const has = disc.has(b.id);
                return (
                  <li key={b.id}>
                    <button type="button" className="dg-card" onClick={() => push({ t: 'breed', id: b.id })} aria-label={`${b.name}, ${has ? 'découverte' : 'à découvrir'}`}>
                      <span className={`dg-thumb${has ? '' : ' is-miss'}`}>
                        <DogFace id={b.id} bg />
                        <span className={`dg-status${has ? ' is-ok' : ''}`}>
                          <Icon name={has ? 'check' : 'camera'} size={11} />
                        </span>
                        {s.favs.includes(b.id) && (
                          <span className="dg-fav">
                            <Icon name="heart" size={12} fill />
                          </span>
                        )}
                      </span>
                      <span className="dg-card__t">{b.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </>
  );
}

export function BreedPage({ id }) {
  const { s, dispatch, pop, push, open } = useDemo();
  const b = breedById[id];
  const mine = s.photos.filter((p) => p.breedId === id).slice(0, 2);
  const has = mine.length > 0;
  useEffect(() => {
    dispatch({ type: 'TOUR', k: 'breed' });
  }, [id, dispatch]);
  const fav = s.favs.includes(id);
  const lockedSlot = !s.premium && mine.length >= 1;
  return (
    <>
      <Bar
        title={b.name}
        onBack={pop}
        right={
          <button type="button" className={`dg-bar__btn${fav ? ' is-fav' : ''}`} aria-pressed={fav} aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'} onClick={() => dispatch({ type: 'FAV', id })}>
            <Icon name="heart" size={18} fill={fav} />
          </button>
        }
      />
      <div className="dg-scroll dg-pad">
        <div className="dg-hero">
          <DogFace id={id} title={`Illustration de la race ${b.name}`} />
        </div>
        <div className="dg-tags">
          <Tag tone={has ? 'ok' : null}>{has ? 'Découverte' : 'Non découverte'}</Tag>
          {b.origin.length === 2 && <Tag>Origine : {b.origin}</Tag>}
        </div>
        <dl className="dg-facts">
          <div>
            <dt>Poids</dt>
            <dd>{b.weight || '—'}</dd>
          </div>
          <div>
            <dt>Taille</dt>
            <dd>{b.height || '—'}</dd>
          </div>
        </dl>
        <ul className="dg-traits" aria-label="Caractère">
          {b.traits.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="dg-desc">{b.desc}</p>

        <h4 className="dg-h">Mes photos</h4>
        <div className="dg-slots">
          {[0, 1].map((i) => {
            const p = mine[i];
            if (p)
              return (
                <button key={p.id} type="button" className="dg-slot" onClick={() => open({ t: 'photo', id: p.id })} aria-label={`Ouvrir la photo du ${fmtDate(p.date)}`}>
                  <PhotoScene breedId={p.breedId} variant={p.variant} gear={p.gear} label={`Photo de ${b.name}`} />
                </button>
              );
            if (i === 1 && lockedSlot)
              return (
                <button key="lock" type="button" className="dg-slot is-lock" onClick={() => push({ t: 'premium' })}>
                  <Icon name="lock" size={20} />
                  <span>2e photo : Premium</span>
                </button>
              );
            if (i === 1 && !has) return <span key="e2" className="dg-slot is-empty" aria-hidden="true" />;
            return (
              <button key={`e${i}`} type="button" className="dg-slot is-add" onClick={() => open({ t: 'add', breedId: id })}>
                <Icon name="plus" size={22} />
                <span>Ajouter une photo</span>
              </button>
            );
          })}
        </div>
        {!s.premium && <p className="dg-note">Formule Freemium : une photo par race.</p>}
      </div>
    </>
  );
}

export function AddPhotoSheet({ breedId }) {
  const { s, dispatch, close, push } = useDemo();
  const b = breedById[breedId];
  const [variant, setVariant] = useState(0);
  const [gear, setGear] = useState(null);
  const [title, setTitle] = useState('');
  const [hint, setHint] = useState(false);
  const isNew = !s.photos.some((p) => p.breedId === breedId);
  const save = () => {
    dispatch({ type: 'ADD_PHOTO', breedId, title: title.trim(), variant, gear });
    const spot = SPOTS[s.cursor % SPOTS.length];
    dispatch({ type: 'TOAST', text: `Photo ajoutée : ${isNew ? '+30' : '+10'} XP · lieu fictif : ${spot.city}` });
    close();
  };
  return (
    <div className="dg-sheet" role="dialog" aria-modal="true" aria-label={`Ajouter une photo de ${b.name}`}>
      <div className="dg-sheet__head">
        <h3>Ajouter une photo</h3>
        <button type="button" className="dg-bar__btn" onClick={close} aria-label="Fermer">
          <Icon name="close" />
        </button>
      </div>
      <div className="dg-sheet__body">
        <div className="dg-preview">
          <PhotoScene breedId={breedId} variant={variant} gear={gear} label={`Aperçu de la photo de ${b.name}`} />
        </div>
        <p className="dg-note">Simulation : aucune caméra ni aucun fichier n’est utilisé. Choisissez un décor d’exemple.</p>
        <div className="dg-scenes" role="radiogroup" aria-label="Décor de la photo">
          {[0, 1, 2, 3].map((v) => (
            <button key={v} type="button" role="radio" aria-checked={variant === v} className={`dg-scene${variant === v ? ' is-on' : ''}`} onClick={() => setVariant(v)} aria-label={`Décor ${v + 1}`}>
              <PhotoScene breedId={breedId} variant={v} label="" />
            </button>
          ))}
        </div>
        <label className="dg-field">
          <span>Titre (facultatif, 20 caractères)</span>
          <input value={title} maxLength={20} onChange={(e) => setTitle(e.target.value)} placeholder="Ex. Balade du dimanche" />
        </label>
        <p className="dg-label">Filtres canins</p>
        <div className="dg-chips dg-chips--wrap" role="group" aria-label="Filtres canins">
          {GEARS.map(([k, l]) => (
            <Chip
              key={l}
              on={gear === k}
              onClick={() => {
                if (k && !s.premium) return setHint(true);
                setHint(false);
                setGear(k);
              }}
            >
              {k && !s.premium && <Icon name="lock" size={11} />} {l}
            </Chip>
          ))}
        </div>
        {hint && (
          <p className="dg-note">
            Les filtres font partie de la formule Premium.{' '}
            <button type="button" className="dg-link" onClick={() => { close(); push({ t: 'premium' }); }}>
              Voir Premium
            </button>
          </p>
        )}
      </div>
      <div className="dg-sheet__foot">
        <button type="button" className="dg-btn dg-btn--ghost" onClick={close}>
          Annuler
        </button>
        <button type="button" className="dg-btn" onClick={save}>
          Enregistrer
        </button>
      </div>
    </div>
  );
}

export function PhotoViewer({ photo, own, onOpenBreed }) {
  const { dispatch, close } = useDemo();
  const [sure, setSure] = useState(false);
  const b = breedById[photo.breedId];
  const spot = photo.spot ? spotById[photo.spot] : null;
  return (
    <div className="dg-sheet" role="dialog" aria-modal="true" aria-label={`Rencontre : ${b.name}`}>
      <div className="dg-sheet__head">
        <h3>{b.name}</h3>
        <button type="button" className="dg-bar__btn" onClick={close} aria-label="Fermer">
          <Icon name="close" />
        </button>
      </div>
      <div className="dg-sheet__body">
        <div className="dg-preview">
          <PhotoScene breedId={photo.breedId} variant={photo.variant} gear={photo.gear} label={`Photo de ${b.name}`} />
        </div>
        {photo.title && <p className="dg-photo-title">« {photo.title} »</p>}
        <dl className="dg-facts dg-facts--col">
          <div>
            <dt>Date</dt>
            <dd>{fmtDate(photo.date)}</dd>
          </div>
          <div>
            <dt>Lieu</dt>
            <dd>{spot ? `${spot.place}, ${spot.city} (lieu fictif)` : 'Non localisée'}</dd>
          </div>
        </dl>
      </div>
      <div className="dg-sheet__foot">
        {onOpenBreed && (
          <button type="button" className="dg-btn dg-btn--ghost" onClick={onOpenBreed}>
            Voir la race
          </button>
        )}
        {own &&
          (sure ? (
            <button type="button" className="dg-btn dg-btn--danger" onClick={() => { dispatch({ type: 'DELETE_PHOTO', id: photo.id }); close(); }}>
              Confirmer la suppression
            </button>
          ) : (
            <button type="button" className="dg-btn dg-btn--ghost" onClick={() => setSure(true)}>
              <Icon name="trash" size={15} /> Supprimer
            </button>
          ))}
      </div>
    </div>
  );
}
