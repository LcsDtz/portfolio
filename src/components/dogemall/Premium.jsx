import { useEffect, useState } from 'react';
import { CHECKOUT_STEPS, PLAN_ROWS } from '../../data/dogemall/seed.js';
import { useReducedMotion } from '../../hooks/hooks.js';
import { Icon } from './art.jsx';
import { Bar, Tag } from './parts.jsx';
import { useDemo } from './store.js';

export function PremiumPage() {
  const { s, dispatch, pop } = useDemo();
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1); // -1 : au repos, 0-3 : étape en cours, 4 : terminé
  const total = CHECKOUT_STEPS.length;
  const running = step >= 0 && step < total;

  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setStep((x) => x + 1), reduce ? 250 : 950);
    return () => clearTimeout(t);
  }, [step, running, reduce]);

  useEffect(() => {
    if (step === total) dispatch({ type: 'PREMIUM', on: true });
  }, [step, total, dispatch]);

  const status = (i) => (step < 0 ? (s.premium ? 'done' : 'idle') : i < step ? 'done' : i === step ? 'now' : 'idle');

  return (
    <>
      <Bar title="Premium" onBack={pop} right={<Tag tone={s.premium ? 'ok' : null}>{s.premium ? 'Actif (démo)' : 'Freemium'}</Tag>} />
      <div className="dg-scroll dg-pad">
        <p className="dg-banner" role="note">
          <Icon name="lock" size={14} /> Démonstration : aucune carte n’est demandée, aucun paiement n’est possible et Stripe n’est jamais appelé.
        </p>

        <table className="dg-plans">
          <caption className="sr-only">Comparaison des formules Freemium et Premium</caption>
          <thead>
            <tr>
              <th scope="col">Fonctionnalité</th>
              <th scope="col">Freemium</th>
              <th scope="col">Premium</th>
            </tr>
          </thead>
          <tbody>
            {PLAN_ROWS.map(([k, a, b]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td className={!s.premium ? 'is-cur' : ''}>{a}</td>
                <td className={s.premium ? 'is-cur' : ''}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="dg-note">D’après le concept initial du projet ; la carte et les filtres sont simulés dans cette démonstration.</p>

        <h4 className="dg-h">Parcours technique d’un abonnement</h4>
        <ol className="dg-steps" aria-live="polite">
          {CHECKOUT_STEPS.map(([t, d], i) => (
            <li key={t} className={`is-${status(i)}`}>
              <span className="dg-steps__dot" aria-hidden="true">{status(i) === 'done' ? <Icon name="check" size={12} /> : i + 1}</span>
              <span>
                <strong>{t}</strong>
                <span>{d}</span>
              </span>
            </li>
          ))}
        </ol>

        {s.premium && step < 0 && (
          <div className="dg-confirm">
            <p>Premium est actif dans cette démonstration : photos illimitées, filtres canins, carte mondiale et plus de publicité.</p>
            <button type="button" className="dg-btn dg-btn--ghost" onClick={() => dispatch({ type: 'PREMIUM', on: false })}>
              Revenir à Freemium
            </button>
          </div>
        )}
        {step === total && (
          <div className="dg-confirm dg-confirm--ok" role="status">
            <Icon name="check" size={22} />
            <p>
              <strong>Abonnement fictif confirmé.</strong> Aucun paiement n’a eu lieu. Essayez maintenant un filtre canin sur une photo, ou la carte mondiale.
            </p>
            <button type="button" className="dg-btn" onClick={pop}>
              Terminer
            </button>
          </div>
        )}
        {!s.premium && step < 0 && (
          <button type="button" className="dg-btn dg-btn--block" onClick={() => setStep(0)}>
            S’abonner (simulation)
          </button>
        )}
        {running && (
          <button type="button" className="dg-btn dg-btn--block" disabled>
            Simulation en cours…
          </button>
        )}
      </div>
    </>
  );
}
