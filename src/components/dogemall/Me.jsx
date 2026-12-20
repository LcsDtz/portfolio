import { useMemo, useState } from 'react';
import { ACHIEVEMENTS, ME, MISSIONS, levelFromXp } from '../../data/dogemall/seed.js';
import { Avatar, DogFace, Icon, PhotoScene } from './art.jsx';
import { Bar, Tag, Toggle, XpBar } from './parts.jsx';
import { badgesOf, breedById, discovered, fmtDate, statsOf, useDemo } from './store.js';

const initials = (t) => t.slice(0, 2).toUpperCase();

export function Missions() {
  const { s, dispatch } = useDemo();
  return (
    <section className="dg-card-box" aria-label="Missions quotidiennes">
      <div className="dg-card-box__h">
        <h4>Missions quotidiennes</h4>
        <Tag>Concept initial · simulé</Tag>
      </div>
      <ul className="dg-missions">
        {MISSIONS.map((m) => {
          const v = Math.min(s.mission[m.id], m.n);
          const done = v >= m.n;
          return (
            <li key={m.id}>
              <span className="dg-missions__l">
                <strong>{m.label}</strong>
                <span>
                  {v}/{m.n} · +{m.xp} XP
                </span>
              </span>
              {s.claimed[m.id] ? (
                <Tag tone="ok">Récupérée</Tag>
              ) : (
                <button type="button" className="dg-btn dg-btn--sm" disabled={!done} onClick={() => dispatch({ type: 'CLAIM', id: m.id })}>
                  Récupérer
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Home() {
  const { s, push, goTab, open } = useDemo();
  const lv = levelFromXp(s.xp);
  const disc = useMemo(() => discovered(s), [s.photos]);
  const last = s.photos[0];
  // « Race du jour » : une race non découverte, déterminée par la date (même résultat toute la journée).
  const todayBreed = useMemo(() => {
    const todo = Object.values(breedById).filter((b) => !disc.has(b.id));
    const day = Math.floor(Date.now() / 86400000);
    return todo.length ? todo[day % todo.length] : null;
  }, [disc]);
  return (
    <>
      <Bar title="ACCUEIL" right={<Avatar hue={150} name={ME.username} size={30} />} />
      <div className="dg-scroll dg-pad">
        <section className="dg-card-box">
          <div className="dg-lvl">
            <span className="dg-lvl__n" aria-hidden="true">{lv.level}</span>
            <div>
              <strong>Niveau {lv.level}</strong>
              <span>
                {lv.inLevel}/{lv.toNext} XP · série de {ME.streak} jours
              </span>
            </div>
          </div>
          <XpBar value={lv.inLevel} max={lv.toNext} />
        </section>

        <button type="button" className="dg-card-box dg-prog" onClick={() => goTab('dogdex')}>
          <span>
            <strong>Dogdex</strong>
            <span>{disc.size} races découvertes sur {Object.keys(breedById).length}</span>
          </span>
          <span className="dg-prog__bar" aria-hidden="true">
            <i style={{ width: `${(disc.size / Object.keys(breedById).length) * 100}%` }} />
          </span>
        </button>

        <Missions />

        {last && (
          <section className="dg-card-box">
            <h4>Dernière rencontre</h4>
            <button type="button" className="dg-row" onClick={() => open({ t: 'photo', id: last.id })}>
              <span className="dg-row__img">
                <PhotoScene breedId={last.breedId} variant={last.variant} gear={last.gear} label="" />
              </span>
              <span className="dg-row__txt">
                <strong>{breedById[last.breedId].name}</strong>
                <span>{fmtDate(last.date)}</span>
              </span>
            </button>
          </section>
        )}

        {todayBreed && (
          <section className="dg-card-box">
            <h4>À découvrir aujourd’hui</h4>
            <button type="button" className="dg-row" onClick={() => push({ t: 'breed', id: todayBreed.id })}>
              <span className="dg-row__img dg-row__img--sq">
                <DogFace id={todayBreed.id} />
              </span>
              <span className="dg-row__txt">
                <strong>{todayBreed.name}</strong>
                <span>{todayBreed.traits.slice(0, 3).join(' · ')}</span>
              </span>
            </button>
          </section>
        )}
      </div>
    </>
  );
}

export function ProfileTab() {
  const { s, push, open } = useDemo();
  const lv = levelFromXp(s.xp);
  const st = statsOf(s);
  const all = badgesOf(s);
  const shown = s.featured.map((id) => all.find((b) => b.id === id)).filter((b) => b && b.got);
  return (
    <>
      <Bar
        title="PROFIL"
        right={
          <button type="button" className="dg-bar__btn" onClick={() => push({ t: 'settings' })} aria-label="Paramètres">
            <Icon name="gear" size={19} />
          </button>
        }
      />
      <div className="dg-scroll dg-pad">
        <div className="dg-id">
          <Avatar hue={150} name={ME.username} size={72} ring />
          <div>
            <strong className="dg-id__n">{ME.username}</strong>
            <Tag>Niveau {lv.level}</Tag>
            {s.title && <Tag tone="ok">{s.title}</Tag>}
          </div>
        </div>
        <p className="dg-desc">{ME.bio}</p>
        <XpBar value={lv.inLevel} max={lv.toNext} />
        <p className="dg-note">
          {lv.inLevel}/{lv.toNext} XP avant le niveau {lv.level + 1}
        </p>

        <dl className="dg-stats">
          <div>
            <dt>Photos</dt>
            <dd>{st.photos}</dd>
          </div>
          <div>
            <dt>Races</dt>
            <dd>{st.races}</dd>
          </div>
          <div>
            <dt>Amis</dt>
            <dd>{st.friends}</dd>
          </div>
        </dl>

        <div className="dg-sect-h">
          <h4 className="dg-h">Badges affichés</h4>
          <button type="button" className="dg-link" onClick={() => push({ t: 'achievements' })}>
            Tous les succès
          </button>
        </div>
        <ul className="dg-badges dg-badges--row">
          {shown.length === 0 && <li className="dg-note">Aucun badge affiché. Choisissez-en jusqu’à cinq dans « Tous les succès ».</li>}
          {shown.map((b) => (
            <li key={b.id} className="dg-badge is-on" title={b.title}>
              <span aria-hidden="true">{b.kind === 'geo' ? '⚑' : initials(b.title)}</span>
              <small>{b.title}</small>
            </li>
          ))}
        </ul>

        <Missions />

        <section className="dg-card-box">
          <div className="dg-card-box__h">
            <h4>Formule</h4>
            <Tag tone={s.premium ? 'ok' : null}>{s.premium ? 'Premium (démo)' : 'Freemium'}</Tag>
          </div>
          <button type="button" className="dg-btn dg-btn--block" onClick={() => push({ t: 'premium' })}>
            {s.premium ? 'Gérer l’abonnement fictif' : 'Voir la formule Premium'}
          </button>
        </section>

        <div className="dg-sect-h">
          <h4 className="dg-h">Album</h4>
          <button type="button" className="dg-link" onClick={() => push({ t: 'album' })}>
            Tout voir ({st.photos})
          </button>
        </div>
        <ul className="dg-album">
          {s.photos.slice(0, 6).map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => open({ t: 'photo', id: p.id })} aria-label={`${breedById[p.breedId].name}, ${fmtDate(p.date)}`}>
                <PhotoScene breedId={p.breedId} variant={p.variant} gear={p.gear} label="" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function AlbumPage() {
  const { s, pop, open } = useDemo();
  const [byRace, setByRace] = useState(false);
  const list = useMemo(() => (byRace ? [...s.photos].sort((a, b) => breedById[a.breedId].name.localeCompare(breedById[b.breedId].name, 'fr')) : s.photos), [s.photos, byRace]);
  return (
    <>
      <Bar
        title="Album"
        count={s.photos.length}
        onBack={pop}
        right={
          <button type="button" className="dg-link" onClick={() => setByRace((v) => !v)}>
            {byRace ? 'Par date' : 'Par race'}
          </button>
        }
      />
      <div className="dg-scroll dg-pad">
        {list.length === 0 && <p className="dg-empty">Aucune photo : ouvrez une race du Dogdex pour en ajouter.</p>}
        <ul className="dg-album dg-album--big">
          {list.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => open({ t: 'photo', id: p.id })} aria-label={`${breedById[p.breedId].name}, ${fmtDate(p.date)}`}>
                <PhotoScene breedId={p.breedId} variant={p.variant} gear={p.gear} label="" />
                <span>{breedById[p.breedId].name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function AchievementsPage() {
  const { s, dispatch, pop } = useDemo();
  const all = badgesOf(s);
  const [selId, setSelId] = useState(null);
  const sel = all.find((b) => b.id === selId);
  const got = all.filter((b) => b.got).length;
  const titles = ACHIEVEMENTS.filter((a) => all.find((b) => b.id === a.id)?.got).map((a) => a.titre);
  return (
    <>
      <Bar title="Succès" onBack={pop} count={`${got}/${all.length}`} />
      <div className="dg-scroll dg-pad">
        <ul className="dg-badges">
          {all.map((b) => (
            <li key={b.id}>
              <button type="button" className={`dg-badge${b.got ? ' is-on' : ''}${selId === b.id ? ' is-sel' : ''}`} aria-pressed={selId === b.id} onClick={() => setSelId(b.id)} aria-label={`${b.title}, ${b.got ? 'obtenu' : 'à débloquer'}`}>
                <span aria-hidden="true">{b.got ? (b.kind === 'geo' ? '⚑' : '✓') : '?'}</span>
                <small>{b.title}</small>
              </button>
            </li>
          ))}
        </ul>
        {sel && (
          <section className="dg-card-box" aria-live="polite">
            <div className="dg-card-box__h">
              <h4>{sel.title}</h4>
              <Tag>{sel.cat}</Tag>
            </div>
            <p className="dg-desc">{sel.desc}</p>
            {sel.got ? (
              <button type="button" className="dg-btn dg-btn--block" onClick={() => dispatch({ type: 'FEATURE', id: sel.id })}>
                {s.featured.includes(sel.id) ? 'Retirer du profil' : 'Afficher sur mon profil'}
              </button>
            ) : (
              <p className="dg-note">
                Progression : {sel.progress}/{sel.n}
              </p>
            )}
          </section>
        )}
        <h4 className="dg-h">Titre du profil</h4>
        <div className="dg-chips dg-chips--wrap" role="group" aria-label="Titre actif">
          {titles.length === 0 && <span className="dg-note">Aucun titre débloqué.</span>}
          {[...new Set(titles)].map((t) => (
            <button key={t} type="button" aria-pressed={s.title === t} className={`dg-chip${s.title === t ? ' is-on' : ''}`} onClick={() => dispatch({ type: 'TITLE', title: t })}>
              {t}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export function SettingsPage() {
  const { s, dispatch, pop } = useDemo();
  return (
    <>
      <Bar title="Paramètres" onBack={pop} />
      <div className="dg-scroll dg-pad">
        <label className="dg-field">
          <span>Nom d’utilisateur</span>
          <input value={ME.username} readOnly aria-readonly="true" />
        </label>
        <ul className="dg-settings">
          <li>
            <span>Notifications</span>
            <Toggle label="Notifications" on={s.settings.notifs} onChange={(v) => dispatch({ type: 'SETTING', k: 'notifs', v })} />
          </li>
          <li>
            <span>Profil visible par mes amis</span>
            <Toggle label="Profil visible par mes amis" on={s.settings.friendsCanView} onChange={(v) => dispatch({ type: 'SETTING', k: 'friendsCanView', v })} />
          </li>
        </ul>
        <p className="dg-note">Ces réglages ne sont enregistrés nulle part : ils disparaissent au rechargement de la page.</p>
        <button type="button" className="dg-btn dg-btn--ghost dg-btn--block" onClick={() => { dispatch({ type: 'RESET' }); pop(); }}>
          Réinitialiser la démonstration
        </button>
      </div>
    </>
  );
}
