import { useEffect, useMemo, useState } from 'react';
import { DIRECTORY, FRIENDS, INCOMING, ME, spotById } from '../../data/dogemall/seed.js';
import { Avatar, DogFace, Icon, PhotoScene } from './art.jsx';
import { Bar, Tag } from './parts.jsx';
import { breedById, discovered, fmtDate, norm, people, useDemo } from './store.js';

const everyone = [...FRIENDS, ...INCOMING, ...DIRECTORY];

export function FriendsTab() {
  const { s, push } = useDemo();
  return (
    <>
      <Bar
        title="AMIS"
        count={s.friends.length}
        right={
          <>
            <button type="button" className="dg-bar__btn dg-bar__btn--badge" onClick={() => push({ t: 'requests' })} aria-label={`Demandes d’amis reçues : ${s.incoming.length}`}>
              <Icon name="users" size={18} />
              {s.incoming.length > 0 && <b>{s.incoming.length}</b>}
            </button>
            <button type="button" className="dg-bar__btn" onClick={() => push({ t: 'addfriend' })} aria-label="Ajouter un ami">
              <Icon name="plus" size={20} />
            </button>
          </>
        }
      />
      <div className="dg-scroll dg-pad">
        {s.friends.length === 0 && (
          <div className="dg-empty">
            <p>Aucun ami pour l’instant.</p>
            <button type="button" className="dg-btn" onClick={() => push({ t: 'addfriend' })}>
              Ajouter un ami
            </button>
          </div>
        )}
        <ul className="dg-list">
          {s.friends.map((id) => {
            const f = people[id];
            return (
              <li key={id}>
                <button type="button" className="dg-row" onClick={() => push({ t: 'friend', id })}>
                  <Avatar hue={f.hue} name={f.username} />
                  <span className="dg-row__txt">
                    <strong>{f.username}</strong>
                    <span>
                      Niveau {f.level} · {f.breeds.length} races
                    </span>
                  </span>
                  {f.visible === false && <Icon name="lock" size={15} />}
                </button>
              </li>
            );
          })}
        </ul>
        {s.pending.length > 0 && (
          <>
            <h4 className="dg-h">Demandes envoyées</h4>
            <ul className="dg-list">
              {s.pending.map((id) => (
                <li key={id} className="dg-row dg-row--static">
                  <Avatar hue={people[id].hue} name={people[id].username} />
                  <span className="dg-row__txt">
                    <strong>{people[id].username}</strong>
                    <span>En attente de réponse…</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
}

export function FriendPage({ id }) {
  const { s, dispatch, pop, push, open } = useDemo();
  const f = people[id];
  const [sure, setSure] = useState(false);
  const isFriend = s.friends.includes(id);
  const disc = useMemo(() => discovered(s), [s.photos]);
  useEffect(() => {
    if (isFriend) dispatch({ type: 'VISIT' });
  }, [id, isFriend, dispatch]);
  const common = f.breeds.filter((b) => disc.has(b)).length;
  return (
    <>
      <Bar title="Profil" onBack={pop} />
      <div className="dg-scroll dg-pad">
        <div className="dg-id">
          <Avatar hue={f.hue} name={f.username} size={72} ring />
          <div>
            <strong className="dg-id__n">{f.username}</strong>
            <Tag>Niveau {f.level}</Tag>
            {f.title && <Tag tone="ok">{f.title}</Tag>}
          </div>
        </div>
        <p className="dg-desc">{f.bio}</p>

        {f.visible === false ? (
          <div className="dg-lockbox">
            <Icon name="lock" size={22} />
            <p>Ce profil n’est pas visible : l’ami a limité l’accès à sa collection (réglage de confidentialité).</p>
          </div>
        ) : (
          <>
            <dl className="dg-stats">
              <div>
                <dt>Races</dt>
                <dd>{f.breeds.length}</dd>
              </div>
              <div>
                <dt>Rencontres</dt>
                <dd>{f.photos.length}</dd>
              </div>
              <div>
                <dt>En commun</dt>
                <dd>{common}</dd>
              </div>
            </dl>
            <h4 className="dg-h">Sa collection</h4>
            <ul className="dg-mini">
              {f.breeds.map((b) => (
                <li key={b}>
                  <button type="button" onClick={() => push({ t: 'breed', id: b })} aria-label={breedById[b].name} title={breedById[b].name}>
                    <DogFace id={b} />
                  </button>
                </li>
              ))}
            </ul>
            {f.photos.length > 0 && (
              <>
                <h4 className="dg-h">Ses rencontres</h4>
                <ul className="dg-list">
                  {f.photos.map(([breedId, date, spot], i) => (
                    <li key={i}>
                      <button type="button" className="dg-row" onClick={() => open({ t: 'photo', photo: { id: `${id}-${i}`, breedId, date, spot, variant: i, title: '', gear: null }, own: false })}>
                        <span className="dg-row__img">
                          <PhotoScene breedId={breedId} variant={i} label="" />
                        </span>
                        <span className="dg-row__txt">
                          <strong>{breedById[breedId].name}</strong>
                          <span>
                            {fmtDate(date)} · {spotById[spot].city}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}

        {isFriend &&
          (sure ? (
            <div className="dg-confirm">
              <p>Retirer {f.username} de vos amis ?</p>
              <button type="button" className="dg-btn dg-btn--danger" onClick={() => { dispatch({ type: 'REMOVE', id }); dispatch({ type: 'TOAST', text: `${f.username} retiré de vos amis (simulation)` }); pop(); }}>
                Confirmer
              </button>
              <button type="button" className="dg-btn dg-btn--ghost" onClick={() => setSure(false)}>
                Annuler
              </button>
            </div>
          ) : (
            <button type="button" className="dg-btn dg-btn--ghost dg-btn--block" onClick={() => setSure(true)}>
              Retirer des amis
            </button>
          ))}
      </div>
    </>
  );
}

export function RequestsPage() {
  const { s, dispatch, pop, push } = useDemo();
  return (
    <>
      <Bar title="Demandes reçues" onBack={pop} />
      <div className="dg-scroll dg-pad">
        {s.incoming.length === 0 && <p className="dg-empty">Aucune demande en attente.</p>}
        <ul className="dg-list">
          {s.incoming.map((id) => {
            const f = people[id];
            return (
              <li key={id} className="dg-req">
                <button type="button" className="dg-row" onClick={() => push({ t: 'friend', id })}>
                  <Avatar hue={f.hue} name={f.username} />
                  <span className="dg-row__txt">
                    <strong>{f.username}</strong>
                    <span>Niveau {f.level}</span>
                  </span>
                </button>
                <div className="dg-req__a">
                  <button type="button" className="dg-btn" onClick={() => { dispatch({ type: 'ACCEPT', id }); dispatch({ type: 'TOAST', text: `${f.username} est maintenant votre ami` }); }}>
                    Accepter
                  </button>
                  <button type="button" className="dg-btn dg-btn--ghost" onClick={() => dispatch({ type: 'DECLINE', id })}>
                    Refuser
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export function AddFriendPage() {
  const { s, dispatch, pop, sendRequest } = useDemo();
  const [name, setName] = useState('');
  const [err, setErr] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const n = norm(name.trim().replace(/^@/, ''));
    if (!n) return setErr('Saisissez un nom d’utilisateur.');
    if (n === ME.username) return setErr('Vous ne pouvez pas vous ajouter vous-même.');
    const p = everyone.find((x) => norm(x.username) === n);
    if (!p) return setErr('Utilisateur introuvable. Dans cette démonstration, seuls les noms fictifs listés ci-dessous existent.');
    if (s.friends.includes(p.id)) return setErr(`${p.username} fait déjà partie de vos amis.`);
    if (s.pending.includes(p.id)) return setErr('Une demande est déjà en attente.');
    if (s.incoming.includes(p.id)) return setErr(`${p.username} vous a déjà envoyé une demande : voir « Demandes reçues ».`);
    sendRequest(p.id);
    pop();
  };
  const free = DIRECTORY.filter((d) => !s.friends.includes(d.id) && !s.pending.includes(d.id));
  return (
    <>
      <Bar title="Ajouter un ami" onBack={pop} />
      <div className="dg-scroll dg-pad">
        <form onSubmit={submit} className="dg-form" noValidate>
          <label className="dg-field">
            <span>Nom d’utilisateur</span>
            <input value={name} onChange={(e) => { setName(e.target.value); setErr(''); }} placeholder="ex. rocco_golden" autoCapitalize="none" autoCorrect="off" spellCheck="false" aria-invalid={!!err} aria-describedby="dg-add-err" />
          </label>
          {err && (
            <p id="dg-add-err" className="dg-error" role="alert">
              {err}
            </p>
          )}
          <button type="submit" className="dg-btn dg-btn--block">
            Envoyer la demande
          </button>
        </form>
        <p className="dg-note">Simulation : la personne « accepte » après un court délai. Aucun message n’est envoyé à qui que ce soit.</p>
        <h4 className="dg-h">Suggestions fictives</h4>
        <ul className="dg-list">
          {free.map((d) => (
            <li key={d.id} className="dg-row dg-row--static">
              <Avatar hue={d.hue} name={d.username} />
              <span className="dg-row__txt">
                <strong>{d.username}</strong>
                <span>Niveau {d.level}</span>
              </span>
              <button type="button" className="dg-btn dg-btn--sm" onClick={() => { sendRequest(d.id); pop(); }}>
                Ajouter
              </button>
            </li>
          ))}
          {free.length === 0 && <li className="dg-empty">Toutes les suggestions ont été utilisées.</li>}
        </ul>
      </div>
    </>
  );
}
