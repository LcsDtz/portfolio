import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { seoDemos } from '../../data/seoDemo.js';
import { useReducedMotion } from '../../hooks/hooks.js';
import { Icon } from '../ui/ui.jsx';
import '../../styles/seo-demo.css';

const TABS = [
  { id: 'analyse', label: 'Analyse SEO' },
  { id: 'plan', label: 'Plan' },
  { id: 'article', label: 'Article rédigé' },
  { id: 'verif', label: 'Vérification' },
];

const INLINE = /(\*\*[^*]+\*\*|\*[^*\n]+\*)/;
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function highlight(text, re) {
  if (!re) return text;
  return text.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

/** Gras / italique Markdown + surlignage du mot-clé exact. */
function Inline({ text, re }) {
  return text.split(INLINE).map((seg, i) => {
    if (!seg) return null;
    if (/^\*\*[^*]+\*\*$/.test(seg)) return <strong key={i}>{highlight(seg.slice(2, -2), re)}</strong>;
    if (/^\*[^*\n]+\*$/.test(seg)) return <em key={i}>{highlight(seg.slice(1, -1), re)}</em>;
    return <Fragment key={i}>{highlight(seg, re)}</Fragment>;
  });
}

function Blocks({ blocks, re }) {
  return blocks.map((b, i) => {
    if (b.t === 'p') return <p key={i}><Inline text={b.text} re={re} /></p>;
    const Tag = b.t === 'ol' ? 'ol' : 'ul';
    return (
      <Tag key={i} className={`art__${b.t}`} {...(b.t === 'ol' ? { start: b.start } : {})}>
        {b.items.map((it, j) => (
          <li key={j} {...(b.t === 'ol' ? { 'data-n': `${(b.start ?? 1) + j}.` } : {})}><Inline text={it} re={re} /></li>
        ))}
      </Tag>
    );
  });
}

/** Titre de l'article : rôle « heading » (niveau 5 à 7) pour ne pas casser la hiérarchie de la page. */
function ArtHeading({ level, id, children }) {
  return (
    <div id={id} className={`art__h art__h--${level}`} role="heading" aria-level={level + 4} tabIndex={-1}>
      <span className="art__lv" aria-hidden="true">H{level}</span>
      {children}
    </div>
  );
}

function Analysis({ demo }) {
  const limit = demo.analysis.find((a) => /^limite$/i.test(a.k));
  return (
    <div className="seo-pane">
      <dl className="seo-kv">
        {demo.analysis
          .filter((a) => a !== limit)
          .map((a) => (
            <div key={a.k} className={/mot-cl[ée] principal/i.test(a.k) ? 'is-key' : ''}>
              <dt>{a.k}</dt>
              <dd>{a.v}</dd>
            </div>
          ))}
      </dl>
      {limit && (
        <p className="seo-callout">
          <strong>Limite annoncée par l’agent. </strong>
          {limit.v}
        </p>
      )}
    </div>
  );
}

function Plan({ demo, onRead }) {
  return (
    <div className="seo-pane">
      <p className="seo-hint">Le plan est un squelette : titres et intentions. Le texte est rédigé dans l’onglet « Article rédigé ».</p>
      <ul className="plan">
        <li className="plan__row plan__row--1">
          <span className="plan__lv" aria-hidden="true">H1</span>
          <span className="plan__t">{demo.plan.h1}</span>
        </li>
        <li className="plan__row plan__row--intro">
          <span className="plan__lv" aria-hidden="true">intro</span>
          <span className="plan__t">
            Introduction <span className="plan__i">{demo.plan.intro}</span>
          </span>
        </li>
        {demo.plan.entries.map((e) => (
          <li key={e.id} className={`plan__row plan__row--${e.level}`}>
            <span className="plan__lv" aria-hidden="true">H{e.level}</span>
            <span className="plan__t">
              {e.title}
              {e.intent && <span className="plan__i">{e.intent}</span>}
            </span>
            <span className="plan__r">
              <span className="plan__w">{e.words} mots</span>
              <button type="button" className="plan__read" onClick={() => onRead(e.id)} aria-label={`Lire la section « ${e.title} »`}>
                Lire
                <Icon name="arrow" size={14} />
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Article({ demo, re, jump, clearJump }) {
  const readerRef = useRef(null);
  const [active, setActive] = useState(demo.article.sections[0]?.id);
  const secs = demo.article.sections;

  // Saut instantané : fiable partout et sans mouvement superflu (prefers-reduced-motion respecté d'office).
  const scrollTo = useCallback((id) => {
    const root = readerRef.current;
    const el = root?.querySelector(`#${CSS.escape(`art-${id}`)}`);
    if (!root || !el) return;
    root.scrollTop = Math.max(0, el.offsetTop - 12);
    el.focus({ preventScroll: true });
    setActive(id);
  }, []);

  useEffect(() => {
    if (!jump) return;
    scrollTo(jump);
    clearJump();
  }, [jump, scrollTo, clearJump]);

  const raf = useRef(0);
  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const root = readerRef.current;
      if (!root) return;
      const atEnd = root.scrollTop + root.clientHeight >= root.scrollHeight - 4;
      let cur = secs[0].id;
      if (atEnd) cur = secs[secs.length - 1].id;
      else
        for (const s of secs) {
          const el = root.querySelector(`#${CSS.escape(`art-${s.id}`)}`);
          if (el && el.offsetTop - root.scrollTop <= 40) cur = s.id;
        }
      setActive((a) => (a === cur ? a : cur));
    });
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <div className="seo-read">
      <nav className="toc" aria-label="Sommaire de l’article">
        <ul>
          {secs.map((s) => (
            <li key={s.id} className={`toc__l${s.level}`}>
              <button type="button" onClick={() => scrollTo(s.id)} aria-current={active === s.id ? 'true' : undefined}>
                {s.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="reader" ref={readerRef} onScroll={onScroll} tabIndex={0} role="region" aria-label="Article rédigé, zone défilante">
        <article className="art">
          <ArtHeading level={1} id="art-h1">{highlight(demo.article.h1, re)}</ArtHeading>
          <Blocks blocks={demo.article.intro} re={re} />
          {secs.map((s) => (
            <section key={s.id} className={`art__sec art__sec--${s.level}`}>
              <ArtHeading level={s.level} id={`art-${s.id}`}>{highlight(s.title, re)}</ArtHeading>
              <Blocks blocks={s.blocks} re={re} />
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

function Verif({ demo }) {
  // Recalculé ici à partir des données enregistrées, indépendamment du bilan rédigé par l'agent.
  const entries = demo.plan.entries;
  const written = entries.filter((e) => e.words >= 15).length;
  return (
    <div className="seo-pane">
      <p className="seo-hint">Bilan rédigé par l’agent à la fin de sa réponse :</p>
      <ul className="seo-check">
        {demo.check.map((c, i) => (
          <li key={i}>
            <Inline text={c.v} />
            {c.sub && (
              <ul>
                {c.sub.map((s, j) => (
                  <li key={j}><Inline text={s} /></li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <p className="seo-recheck">
        <strong>Recontrôle dans ce navigateur : </strong>
        {written} titres sur {entries.length} ont un texte rédigé. Le plan est donc bien suivi d’un contenu, section par section.
      </p>
    </div>
  );
}

export default function SeoDemo() {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const demo = seoDemos[idx];
  const [phase, setPhase] = useState('idle');
  const [shown, setShown] = useState(0);
  const [tab, setTab] = useState('analyse');
  const [hl, setHl] = useState(true);
  const [jump, setJump] = useState(null);
  const tabsRef = useRef(null);

  const log = useMemo(
    () => [
      'Analyse de la demande : intention, mot-clé, public, limites',
      `Plan : ${demo.plan.entries.length} titres H2 / H3, conclusion et FAQ`,
      `Rédaction de chaque titre du plan : ${demo.stats.articleWords} mots`,
      `Vérification : ${demo.plan.entries.length} titres, ${demo.plan.entries.length} rédigés, faits à vérifier signalés`,
    ],
    [demo],
  );

  useEffect(() => {
    if (phase !== 'running') return;
    if (shown >= log.length) {
      setPhase('done');
      return;
    }
    const t = setTimeout(() => setShown((s) => s + 1), reduced ? 0 : 520);
    return () => clearTimeout(t);
  }, [phase, shown, log.length, reduced]);

  const choose = (i) => {
    setIdx(i);
    setPhase('idle');
    setShown(0);
    setTab('analyse');
  };
  const start = () => {
    setShown(0);
    setTab('analyse');
    setPhase('running');
  };
  const read = (id) => {
    setTab('article');
    setJump(id);
  };
  const clearJump = useCallback(() => setJump(null), []);

  // Formes du mot-clé réellement présentes dans l'article (expression exacte et variantes relevées), la plus longue d'abord.
  const pattern = useMemo(() => [...demo.forms].sort((a, b) => b.length - a.length).map(escapeRe).join('|'), [demo]);
  const re = useMemo(() => (hl && pattern ? new RegExp(`(${pattern})`, 'gi') : null), [hl, pattern]);
  const { kwCount, inH1 } = useMemo(() => {
    const txt = [demo.article.h1, ...demo.article.intro.map((b) => b.text ?? ''), ...demo.article.sections.flatMap((s) => [s.title, ...s.blocks.map((b) => b.text ?? b.items.join(' '))])].join(' ');
    return {
      kwCount: (txt.match(new RegExp(pattern, 'gi')) || []).length,
      inH1: new RegExp(pattern, 'i').test(demo.article.h1),
    };
  }, [demo, pattern]);

  const onTabKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const i = TABS.findIndex((t) => t.id === tab);
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[n].id);
    tabsRef.current?.querySelector(`#seo-tab-${TABS[n].id}`)?.focus();
  };

  return (
    <div className="demo seo">
      <div className="demo__head">
        <h4>Démo&nbsp;: un mot-clé devient un article complet</h4>
        <p className="demo__sim">
          Rejeu d’une réponse réelle de l’agent, enregistrée le 20/12/2026 : aucun modèle d’IA n’est appelé dans ce navigateur. Vous ne pouvez pas saisir un autre sujet ici.
        </p>
      </div>

      <div className="seo-ex" role="radiogroup" aria-label="Exemple de demande">
        {seoDemos.map((d, i) => (
          <button key={d.id} type="button" role="radio" aria-checked={i === idx} className={i === idx ? 'is-on' : ''} onClick={() => choose(i)}>
            {d.label}
          </button>
        ))}
      </div>

      <div className="seo-run">
        <div>
          <p className="demo__label">demande envoyée à l’agent</p>
          <p className="demo__quote">{demo.prompt}</p>
          {demo.note && <p className="seo-note-ex">{demo.note}</p>}
        </div>
        <button className="btn btn--solid demo__run" type="button" onClick={start} disabled={phase === 'running'}>
          <span>{phase === 'done' ? 'Relancer la démo' : phase === 'running' ? 'Rédaction en cours…' : 'Lancer la démo'}</span>
          <Icon name="play" size={16} />
        </button>
      </div>

      <div className="demo__out seo-out" aria-busy={phase === 'running'}>
        {phase === 'idle' && <p className="demo__empty hand">Le résultat apparaîtra ici : analyse, plan, puis article rédigé.</p>}
        {phase !== 'idle' && (
          <ol className="demo__log" aria-live="polite">
            {log.slice(0, shown).map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
        )}

        {phase === 'done' && (
          <div className="seo-result">
            <p className="seo-stats">
              Plan&nbsp;: {demo.stats.planTitles} titres · Article&nbsp;: {demo.stats.articleWords} mots · Mot-clé&nbsp;: {kwCount} fois{inH1 ? ', dont dans le H1' : ''}
            </p>
            <div className="seo-tabs" role="tablist" aria-label="Parties du résultat" ref={tabsRef} onKeyDown={onTabKey}>
              {TABS.map((t, i) => (
                <button
                  key={t.id}
                  id={`seo-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  aria-controls={`seo-panel-${t.id}`}
                  tabIndex={tab === t.id ? 0 : -1}
                  className={tab === t.id ? 'is-on' : ''}
                  onClick={() => setTab(t.id)}
                >
                  <span className="seo-tabs__n" aria-hidden="true">{i + 1}</span>
                  {t.label}
                </button>
              ))}
              {tab === 'article' && (
                <label className="seo-hl">
                  <input type="checkbox" checked={hl} onChange={(e) => setHl(e.target.checked)} />
                  Surligner le mot-clé
                </label>
              )}
            </div>
            <div id={`seo-panel-${tab}`} role="tabpanel" aria-labelledby={`seo-tab-${tab}`}>
              {tab === 'analyse' && <Analysis demo={demo} />}
              {tab === 'plan' && <Plan demo={demo} onRead={read} />}
              {tab === 'article' && <Article demo={demo} re={re} jump={jump} clearJump={clearJump} />}
              {tab === 'verif' && <Verif demo={demo} />}
            </div>
            <p className="seo-src">
              Source : sortie non retouchée de l’agent, enregistrée dans le dépôt de l’agent (<span translate="no">{demo.source}</span>).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
