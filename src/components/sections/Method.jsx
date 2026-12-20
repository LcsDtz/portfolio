import MethodSchema from '../../assets/illustrations/MethodSchema.jsx';
import { useInView } from '../../hooks/hooks.js';
import Section from '../layout/Section.jsx';

const steps = [
  ['Identifier un besoin concret', 'Partir d’une tâche réelle et répétitive, pas d’une idée d’IA.'],
  ['Définir le périmètre', 'Ce que l’agent fait, et surtout ce qu’il ne fait pas.'],
  ['Découper en responsabilités', 'Une spécialité par agent, plutôt qu’un agent qui fait tout.'],
  ['Créer les Skills', 'Des blocs de savoir ciblés, chargés seulement quand ils servent.'],
  ['Poser règles et permissions', 'Ce qui est autorisé, ce qui est interdit, ce qui demande confirmation.'],
  ['Optimiser le contexte', 'Moins de tokens inutiles : instructions courtes, Skills à la demande.'],
  ['Tester sur des scénarios', 'Cas réels et cas limites, pour repérer les faux positifs.'],
  ['Améliorer progressivement', 'Chaque erreur observée devient une règle ou un test.'],
];

const principles = [
  ['Spécialisation', 'Un agent étroit se trompe moins qu’un généraliste.'],
  ['Séparation des responsabilités', 'Chaque agent et chaque Skill a un rôle unique, donc testable.'],
  ['Permissions maîtrisées', 'Un agent n’a accès qu’à ce dont il a besoin pour sa tâche.'],
  ['Moins de faux positifs', 'Des règles claires sur ce qui mérite d’être signalé.'],
  ['Contexte limité', 'Seules les instructions utiles à la tâche sont chargées.'],
  ['Fiable et maintenable', 'Des Skills lisibles qu’on peut corriger un par un.'],
];

export default function Method() {
  const [ref, seen] = useInView({ threshold: 0.2 });
  return (
    <Section id="methode" title="Concevoir un agent, ce n’est pas écrire un prompt" note="la méthode derrière les six agents">
      <ol className="steps">
        {steps.map(([t, d], i) => (
          <li key={t} className="step">
            <span className="step__n" aria-hidden="true">{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
      <p className="steps__loop hand" aria-hidden="true">↺ et on recommence à partir du résultat</p>

      <div className="schema">
        <div ref={ref} className={`schema__art${seen ? ' is-in' : ''}`}>
          <MethodSchema />
        </div>
        <div className="schema__text">
          <h3>Architecturer l’IA, pas seulement l’utiliser</h3>
          <dl className="principles">
            {principles.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
