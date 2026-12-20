import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/hooks.js';
import { Icon } from '../ui/ui.jsx';

const LEVELS = ['CRITICAL', 'WARNING', 'SUGGESTION'];

function Code({ text, lang }) {
  const lines = text.split('\n');
  return (
    <pre className={`code code--${lang}`} tabIndex={0} translate="no">
      <code>
        {lines.map((l, i) => {
          let cls = '';
          if (lang === 'diff') cls = l.startsWith('+') ? 'ln--add' : l.startsWith('-') ? 'ln--del' : '';
          if (lang === 'conflict') cls = /^(<{7}|={7}|>{7})/.test(l) ? 'ln--mark' : '';
          return (
            <span key={i} className={`ln ${cls}`}>
              {l || ' '}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

function Block({ b, visible }) {
  switch (b.kind) {
    case 'code':
      return <Code text={b.text} lang={b.lang} />;
    case 'text':
      return <p className="demo__text">{b.text}</p>;
    case 'list':
      return (
        <div className="demo__list">
          {b.title && <h5>{b.title}</h5>}
          <ul>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
        </div>
      );
    case 'kv':
      return (
        <dl className="demo__kv">
          {b.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      );
    case 'finding':
      return visible ? (
        <div className={`finding finding--${b.level.toLowerCase()}`}>
          <span className="finding__level">{b.level}</span>
          <span className="finding__line">ligne {b.line}</span>
          <p>{b.text}</p>
        </div>
      ) : null;
    default:
      return null;
  }
}

export default function AgentDemo({ demo }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState('idle'); // idle | running | done
  const [shown, setShown] = useState(0);
  const [filter, setFilter] = useState(() => new Set(LEVELS));
  const hasFindings = demo.output.some((b) => b.kind === 'finding');

  useEffect(() => {
    if (phase !== 'running') return;
    if (shown >= demo.log.length) {
      setPhase('done');
      return;
    }
    const t = setTimeout(() => setShown((s) => s + 1), reduced ? 0 : 480);
    return () => clearTimeout(t);
  }, [phase, shown, demo.log.length, reduced]);

  const start = () => {
    setShown(0);
    setPhase('running');
  };
  const toggle = (lvl) =>
    setFilter((f) => {
      const n = new Set(f);
      n.has(lvl) ? n.delete(lvl) : n.add(lvl);
      return n;
    });

  return (
    <div className="demo">
      <div className="demo__head">
        <h4>Démo&nbsp;: {demo.title}</h4>
        <p className="demo__sim">Démonstration simulée côté navigateur : aucun modèle d’IA n’est appelé.</p>
      </div>

      <div className="demo__grid">
        <div className="demo__col">
          <p className="demo__label">{demo.inputLabel}</p>
          {demo.inputLang === 'plain' ? <p className="demo__quote">{demo.input}</p> : <Code text={demo.input} lang={demo.inputLang} />}
          <button className="btn btn--solid demo__run" type="button" onClick={start} disabled={phase === 'running'}>
            <span>{phase === 'done' ? 'Relancer la démo' : phase === 'running' ? 'Analyse en cours…' : 'Lancer la démo'}</span>
            <Icon name="play" size={16} />
          </button>
        </div>

        <div className="demo__col demo__out" aria-live="polite" aria-busy={phase === 'running'}>
          {phase === 'idle' && <p className="demo__empty hand">Le résultat apparaîtra ici.</p>}
          {phase !== 'idle' && (
            <ol className="demo__log">
              {demo.log.slice(0, shown).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ol>
          )}
          {phase === 'done' && (
            <div className="demo__result">
              <p className="demo__label">{demo.outputLabel}</p>
              {hasFindings && (
                <div className="demo__filters" role="group" aria-label="Filtrer par gravité">
                  {LEVELS.map((l) => (
                    <button key={l} type="button" className={`chip chip--${l.toLowerCase()}`} aria-pressed={filter.has(l)} onClick={() => toggle(l)}>
                      {l}
                    </button>
                  ))}
                </div>
              )}
              {demo.output.map((b, i) => (
                <Block key={i} b={b} visible={b.kind !== 'finding' || filter.has(b.level)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
