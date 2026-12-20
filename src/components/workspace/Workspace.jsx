import { useEffect, useRef, useState } from 'react';
import '../../styles/workspace.css';
import { agentArt } from '../../assets/illustrations/AgentArt.jsx';
import { agents, categories } from '../../data/agents.js';
import { agentRepos } from '../../data/repos.js';
import { allMode, fallbackReply, seededScenario, workspaceBanner, wsAgents } from '../../data/workspace.js';
import { useReducedMotion } from '../../hooks/hooks.js';
import { Tags } from '../ui/ui.jsx';

const byId = Object.fromEntries(agents.map((a) => [a.id, a]));
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const truncate = (s, n) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

let uid = 0;
const nid = (p) => `${p}${++uid}`;

// Retrouve la demande écrite à l'avance la plus proche (mots-clés communs). Aucune compréhension du texte.
function matchScenario(text, scenarios) {
  const t = norm(text);
  let best = null;
  let score = 0;
  for (const s of scenarios) {
    const n = [...new Set(s.keywords.map(norm))].filter((k) => t.includes(k)).length;
    if (n > score) {
      score = n;
      best = s;
    }
  }
  return best;
}

const agentMsg = (agentId, sc, state = 'done') => ({ id: nid('m'), role: 'agent', agentId, skill: sc.skill, intro: sc.intro, blocks: sc.blocks, state });

// Une conversation d'exemple déjà « jouée » par agent, pour que l'historique ne soit pas vide.
function seedConvos() {
  const list = agents.map((a) => {
    const sc = wsAgents[a.id].scenarios[seededScenario];
    return { id: `seed-${a.id}`, agentId: a.id, title: sc.title, example: true, msgs: [{ id: nid('m'), role: 'user', text: sc.prompt }, agentMsg(a.id, sc)] };
  });
  list.push({ id: 'seed-all', agentId: 'all', title: 'Nouvelle conversation', example: false, msgs: [] });
  return list;
}

function AgentIcon({ id }) {
  const Art = agentArt[id];
  return (
    <span className="ws-ico" aria-hidden="true">
      {Art ? <Art /> : <AllIcon />}
    </span>
  );
}

function AllIcon() {
  return (
    <svg className="sk" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      {[[10, 10], [30, 10], [10, 30], [30, 30], [20, 20]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="4.2" />
      ))}
      <path d="M13 13l4 4M27 13l-4 4M13 27l4-4M27 27l-4-4" />
    </svg>
  );
}

function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (b.kind === 'text') return <p key={i} className="ws-text">{b.text}</p>;
    if (b.kind === 'list') {
      const L = b.ordered ? 'ol' : 'ul';
      return (
        <div key={i} className="ws-block">
          {b.title && <p className="ws-block__t">{b.title}</p>}
          <L className={`ws-list${b.ordered ? ' is-ordered' : ''}`}>
            {b.items.map((it, j) => (
              <li key={it} data-n={j + 1}>{it}</li>
            ))}
          </L>
        </div>
      );
    }
    if (b.kind === 'kv') {
      return (
        <dl key={i} className="ws-kv">
          {b.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      );
    }
    if (b.kind === 'code') {
      return (
        <figure key={i} className="ws-code">
          <figcaption>{b.lang}</figcaption>
          <pre tabIndex={0}><code>{b.text}</code></pre>
        </figure>
      );
    }
    if (b.kind === 'finding') {
      return (
        <p key={i} className={`ws-find ws-find--${b.level.toLowerCase()}`}>
          <span className="ws-find__lvl">{b.level}</span>
          {b.line != null && <span className="ws-find__line">ligne {b.line}</span>}
          <span>{b.text}</span>
        </p>
      );
    }
    return null;
  });
}

const STATUS = { waiting: 'en attente', working: 'en cours', done: 'terminé' };

function Message({ m }) {
  if (m.role === 'user') {
    return (
      <li className="ws-msg ws-msg--user">
        <p className="ws-msg__who">Vous</p>
        <p className="ws-bubble">{m.text}</p>
      </li>
    );
  }
  if (m.role === 'plan') {
    return (
      <li className="ws-msg ws-msg--card">
        <p className="ws-msg__who">Répartition de la demande <span className="ws-sim">fictive</span></p>
        <p className="ws-text">{m.intro}</p>
        <ol className="ws-plan">
          {m.plan.map((p) => (
            <li key={p.agent} className={`is-${p.status}`}>
              <AgentIcon id={p.agent} />
              <span className="ws-plan__txt">
                <strong>{byId[p.agent].name}</strong>
                <span>{p.task}</span>
              </span>
              <span className="ws-plan__st">{STATUS[p.status]}</span>
            </li>
          ))}
        </ol>
      </li>
    );
  }
  if (m.role === 'synthesis') {
    return (
      <li className="ws-msg ws-msg--card ws-msg--synth">
        <p className="ws-msg__who">{allMode.synthesis.title} <span className="ws-sim">simulée</span></p>
        <ol className="ws-list is-ordered">
          {allMode.synthesis.items.map((it, j) => (
            <li key={it} data-n={j + 1}>{it}</li>
          ))}
        </ol>
        <p className="ws-note">{allMode.synthesis.note}</p>
      </li>
    );
  }
  const a = m.agentId === 'all' ? null : byId[m.agentId];
  return (
    <li className="ws-msg ws-msg--agent">
      <p className="ws-msg__who">
        {a ? <AgentIcon id={a.id} /> : <AgentIcon id="all" />}
        <span>{a ? a.name : allMode.name}{m.task ? ` · ${m.task}` : ''}</span>
        <span className="ws-sim">réponse simulée</span>
      </p>
      {m.state === 'working' ? (
        <p className="ws-working" role="status">
          <span className="ws-dots" aria-hidden="true" />
          {m.skill ? `Skill chargé : ${m.skill}. Rédaction de la réponse…` : 'Application des instructions de l’agent. Rédaction de la réponse…'}
        </p>
      ) : (
        <>
          {m.skill && <p className="ws-skill">Skill : <code>{m.skill}</code></p>}
          {m.intro && <p className={m.fallback ? 'ws-text ws-text--fallback' : 'ws-text'}>{m.intro}</p>}
          <Blocks blocks={m.blocks} />
        </>
      )}
    </li>
  );
}

function InfoPanel({ id, open }) {
  const isAll = id === 'all';
  const a = byId[id];
  const repo = agentRepos[id];
  return (
    <aside className={`ws-info${open ? ' is-open' : ''}`} aria-label={isAll ? 'Fiche du mode Tous les agents' : `Fiche de ${a.name}`}>
      {isAll ? (
        <>
          <p className="ws-info__t">Répartition (fictive)</p>
          <ul className="ws-info__list">
            {allMode.plan.map((p) => (
              <li key={p.agent}>
                <strong>{byId[p.agent].name}</strong>
                <span>{p.task}</span>
              </li>
            ))}
          </ul>
          <p className="ws-info__t">Ce que c’est</p>
          <p className="ws-info__p">Un scénario écrit à l’avance. Il montre à quoi ressemblerait une demande répartie entre plusieurs spécialités, pas une orchestration réelle.</p>
        </>
      ) : (
        <>
          <p className="ws-info__t">Rôle</p>
          <p className="ws-info__p">{a.tagline}</p>
          <p className="ws-info__t">{a.skills.length ? `${a.skills.length} Skills` : 'Skills'}</p>
          {a.skills.length ? <Tags items={a.skills} /> : <p className="ws-info__p">Aucun Skill séparé : tout est dans les instructions de l’agent.</p>}
          <p className="ws-info__t">Garde-fous</p>
          <ul className="ws-info__bullets">
            {wsAgents[id].guardrails.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <p className="ws-info__t">Demandes préparées</p>
          <ul className="ws-info__bullets">
            {wsAgents[id].scenarios.map((s) => (
              <li key={s.id}>{s.title}</li>
            ))}
          </ul>
          {repo && (
            <a className="ws-info__repo" href={repo.url} target="_blank" rel="noopener noreferrer">
              Consulter le code source<span className="sr-only"> de {repo.name} sur GitHub (nouvel onglet)</span>
            </a>
          )}
        </>
      )}
    </aside>
  );
}

export default function Workspace() {
  const reduced = useReducedMotion();
  const [convos, setConvos] = useState(seedConvos);
  const [agentId, setAgentId] = useState('git');
  const [convoId, setConvoId] = useState('seed-git');
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState({});
  const [sideOpen, setSideOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const timers = useRef([]);
  const logRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const convo = convos.find((c) => c.id === convoId);
  const isAll = agentId === 'all';
  const agent = isAll ? null : byId[agentId];
  const name = isAll ? allMode.name : agent.name;
  const history = convos.filter((c) => c.agentId === agentId).reverse();
  const scenarios = isAll ? [] : wsAgents[agentId].scenarios;
  const isBusy = !!busy[convoId];

  // Fait défiler la conversation (et seulement elle) vers le dernier message.
  // Changement de conversation : retour en haut. Nouveau message ou réponse terminée : jusqu'en bas.
  const last = convo?.msgs[convo.msgs.length - 1];
  const shownConvo = useRef(null);
  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    el.scrollTop = shownConvo.current === convoId ? el.scrollHeight : 0;
    shownConvo.current = convoId;
  }, [convoId, convo?.msgs.length, last?.state]);

  const later = (fn, ms) => {
    if (reduced) fn();
    else timers.current.push(setTimeout(fn, ms));
  };
  const update = (cid, fn) => setConvos((cs) => cs.map((c) => (c.id === cid ? { ...c, msgs: fn(c.msgs) } : c)));
  const addMsg = (cid, m) => update(cid, (ms) => [...ms, m]);
  const patchMsg = (cid, mid, p) => update(cid, (ms) => ms.map((m) => (m.id === mid ? { ...m, ...p } : m)));
  const setPlan = (cid, mid, i, status) =>
    update(cid, (ms) => ms.map((m) => (m.id === mid ? { ...m, plan: m.plan.map((p, j) => (j === i ? { ...p, status } : p)) } : m)));

  const runOne = (cid, agent, text, done) => {
    const sc = matchScenario(text, wsAgents[agent].scenarios);
    const mid = nid('m');
    if (!sc) {
      later(() => {
        addMsg(cid, { id: mid, role: 'agent', agentId: agent, state: 'done', intro: fallbackReply, blocks: [], fallback: true });
        done();
      }, 450);
      return;
    }
    addMsg(cid, { id: mid, role: 'agent', agentId: agent, skill: sc.skill, state: 'working', intro: '', blocks: [] });
    later(() => {
      patchMsg(cid, mid, { state: 'done', intro: sc.intro, blocks: sc.blocks });
      done();
    }, 1100);
  };

  const runAll = (cid, text, done) => {
    const ok = allMode.keywords.some((k) => norm(text).includes(norm(k)));
    if (!ok) {
      later(() => {
        addMsg(cid, {
          id: nid('m'),
          role: 'agent',
          agentId: 'all',
          state: 'done',
          fallback: true,
          intro: 'Le mode « Tous les agents » ne rejoue qu’un scénario écrit à l’avance : la mise en place d’une nouvelle fonctionnalité. Utilisez l’exemple proposé sous le champ de saisie.',
          blocks: [],
        });
        done();
      }, 450);
      return;
    }
    const planId = nid('m');
    later(() => addMsg(cid, { id: planId, role: 'plan', intro: allMode.intro, plan: allMode.plan.map((p) => ({ ...p, status: 'waiting' })) }), 500);
    let t = 1300;
    allMode.plan.forEach((p, i) => {
      later(() => setPlan(cid, planId, i, 'working'), t);
      later(() => {
        setPlan(cid, planId, i, 'done');
        addMsg(cid, { id: nid('m'), role: 'agent', agentId: p.agent, task: p.task, state: 'done', skill: null, intro: '', blocks: allMode.results[p.agent] });
      }, t + 900);
      t += 1000;
    });
    later(() => {
      addMsg(cid, { id: nid('m'), role: 'synthesis' });
      done();
    }, t + 400);
  };

  const send = (raw, cid = convoId, ag = agentId) => {
    const text = raw.trim();
    if (!text || busy[cid]) return;
    setConvos((cs) =>
      cs.map((c) =>
        c.id === cid
          ? { ...c, title: c.msgs.some((m) => m.role === 'user') ? c.title : truncate(text, 40), msgs: [...c.msgs, { id: nid('m'), role: 'user', text }] }
          : c,
      ),
    );
    setDraft('');
    setBusy((b) => ({ ...b, [cid]: true }));
    const done = () => setBusy((b) => ({ ...b, [cid]: false }));
    if (ag === 'all') runAll(cid, text, done);
    else runOne(cid, ag, text, done);
  };

  const newConvo = (ag = agentId) => {
    if (convo && convo.agentId === ag && convo.msgs.length === 0) return convo.id;
    const id = nid('c');
    setConvos((cs) => [...cs, { id, agentId: ag, title: 'Nouvelle conversation', example: false, msgs: [] }]);
    setAgentId(ag);
    setConvoId(id);
    setDraft('');
    return id;
  };

  const pickAgent = (id) => {
    setAgentId(id);
    const first = [...convos].reverse().find((c) => c.agentId === id);
    setConvoId(first ? first.id : newConvo(id));
    setDraft('');
    setSideOpen(false);
    setInfoOpen(false);
  };

  const launch = () => {
    const cid = newConvo(agentId);
    send(isAll ? allMode.example : scenarios[0].prompt, cid, agentId);
  };

  const fill = (text) => {
    setDraft(text);
    inputRef.current?.focus();
  };

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send(draft);
    }
  };

  const suggestions = isAll ? [{ id: 'ex', title: 'Nouvelle fonctionnalité', prompt: allMode.example }] : scenarios;

  return (
    <div className="ws" role="region" aria-label="Prototype de l’espace multi-agents">
      <div className="ws__bar">
        <span className="ws__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ws__title">espace-agents</span>
        <span className="ws__chip">prototype · réponses simulées</span>
      </div>
      <p className="ws__banner">{workspaceBanner}</p>

      <div className="ws__body">
        <button className="ws__toggle" type="button" aria-expanded={sideOpen} aria-controls="ws-side" onClick={() => setSideOpen((v) => !v)}>
          <span>{sideOpen ? 'Masquer les agents' : `Agents et historique : ${name}`}</span>
        </button>

        <nav id="ws-side" className={`ws-side${sideOpen ? ' is-open' : ''}`} aria-label="Agents et historique">
          <button className="ws-new" type="button" onClick={() => { newConvo(); setSideOpen(false); inputRef.current?.focus(); }}>
            + Nouvelle conversation
          </button>

          <button className={`ws-agent ws-agent--all${isAll ? ' is-on' : ''}`} type="button" aria-current={isAll ? 'true' : undefined} onClick={() => pickAgent('all')}>
            <AgentIcon id="all" />
            <span className="ws-agent__txt">
              <strong>{allMode.name}</strong>
              <span>mode démonstration</span>
            </span>
          </button>

          {categories.map((c) => (
            <div key={c.id} className="ws-group">
              <p className="ws-group__t">{c.label}</p>
              {agents
                .filter((a) => a.category === c.id)
                .map((a) => (
                  <button key={a.id} className={`ws-agent${agentId === a.id ? ' is-on' : ''}`} type="button" aria-current={agentId === a.id ? 'true' : undefined} onClick={() => pickAgent(a.id)}>
                    <AgentIcon id={a.id} />
                    <span className="ws-agent__txt">
                      <strong>{a.name}</strong>
                      <span>{a.short}</span>
                    </span>
                  </button>
                ))}
            </div>
          ))}

          <div className="ws-group">
            <p className="ws-group__t">Historique · {name}</p>
            <ul className="ws-hist">
              {history.map((c) => (
                <li key={c.id}>
                  <button type="button" className={c.id === convoId ? 'is-on' : ''} aria-current={c.id === convoId ? 'true' : undefined} onClick={() => { setConvoId(c.id); setSideOpen(false); }}>
                    <span>{c.title}</span>
                    {c.example && <em>exemple</em>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <section className="ws-main" aria-label={`Conversation avec ${name}`}>
          <header className="ws-head">
            <AgentIcon id={agentId} />
            <div className="ws-head__txt">
              <h3>{name}</h3>
              <p>{isAll ? allMode.tagline : agent.tagline}</p>
            </div>
            <div className="ws-head__act">
              <button className="ws-btn" type="button" aria-expanded={infoOpen} aria-controls="ws-info" onClick={() => setInfoOpen((v) => !v)}>
                Fiche
              </button>
              <button className="ws-btn ws-btn--go" type="button" onClick={launch} disabled={isBusy}>
                Lancer la démo
              </button>
            </div>
          </header>

          <div id="ws-info" className="ws-infowrap">
            <InfoPanel id={agentId} open={infoOpen} />
          </div>

          <ul className="ws-log" ref={logRef} role="log" aria-live="polite" aria-label={`Messages avec ${name}`} tabIndex={0}>
            {convo.msgs.length === 0 && (
              <li className="ws-empty">
                <p>Aucun message pour l’instant.</p>
                <p>Lancez la démo, essayez une demande suggérée, ou écrivez la vôtre : seules les demandes préparées reçoivent une vraie réponse simulée.</p>
              </li>
            )}
            {convo.msgs.map((m) => (
              <Message key={m.id} m={m} />
            ))}
          </ul>

          <form className="ws-form" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
            <div className="ws-sugg">
              <span>Essayer :</span>
              {suggestions.map((s) => (
                <button key={s.id} type="button" onClick={() => fill(s.prompt)}>
                  {s.title}
                </button>
              ))}
            </div>
            <div className="ws-input">
              <label className="sr-only" htmlFor="ws-text">Votre message à {name}</label>
              <textarea id="ws-text" ref={inputRef} rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={onKey} placeholder={`Écrire à ${name}… (réponse simulée)`} />
              <button className="ws-send" type="submit" disabled={isBusy || !draft.trim()}>
                {isBusy ? 'Réponse…' : 'Envoyer'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
