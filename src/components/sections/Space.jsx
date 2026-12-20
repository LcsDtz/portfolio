import { lazy, Suspense } from 'react';
import HubArt from '../../assets/illustrations/HubArt.jsx';
import { useInView } from '../../hooks/hooks.js';
import Section from '../layout/Section.jsx';

// Le prototype (composant, données, feuille de style) n'est chargé que lorsqu'on s'approche de la section.
const Workspace = lazy(() => import('../workspace/Workspace.jsx'));

const values = [
  ['Outils centralisés', 'Les six agents au même endroit, plutôt que six outils séparés à retrouver.'],
  ['Accès rapide', 'On change d’agent en un clic, la conversation et son historique restent à portée.'],
  ['Expérience unifiée', 'Mêmes gestes et même interface, quel que soit l’agent consulté.'],
  ['Responsabilités séparées', 'Chaque agent garde son périmètre étroit, ses Skills et ses garde-fous.'],
  ['Écosystème évolutif', 'Dans ce prototype, ajouter un septième agent revient à ajouter une entrée de données.'],
  ['IA plus simple à utiliser', 'Pour les développeurs comme pour les équipes métier, sans retenir de commandes ni de prompts.'],
];

export default function Space() {
  const [stageRef, near] = useInView({ rootMargin: '600px 0px', threshold: 0 });
  const [bridgeRef, bridgeSeen] = useInView({ threshold: 0.3 });
  return (
    <Section id="espace" title="Un seul espace. Tous mes agents." note="une interface pensée pour simplifier leur usage" className="section--space">
      <div className="space__pitch">
        <p className="space__lead">
          Plutôt que de jongler entre plusieurs outils spécialisés, j’ai conçu une interface unique pour accéder à mes agents IA et les utiliser selon les besoins.
        </p>
        <p className="space__real">
          <strong>Réel :</strong> les six agents et leurs dépôts publics. <strong>Simulé :</strong> l’interface ci-dessous, ses réponses et la répartition d’une demande entre plusieurs agents. Rien n’y est appelé pour de vrai.
        </p>
      </div>

      <h3 className="space__h">Pourquoi un seul espace</h3>
      <ul className="space__values">
        {values.map(([t, d]) => (
          <li key={t}>
            <strong>{t}</strong>
            <span>{d}</span>
          </li>
        ))}
      </ul>
      <p className="space__claim hand">Des agents spécialisés n’ont de valeur que si leur usage reste simple.</p>

      <div ref={bridgeRef} className={`space__bridge${bridgeSeen ? ' is-in' : ''}`}>
        <HubArt />
      </div>

      <div ref={stageRef} className="space__stage">
        {near ? (
          <Suspense fallback={<p className="space__ph hand">Chargement du prototype…</p>}>
            <Workspace />
          </Suspense>
        ) : (
          <p className="space__ph hand">Le prototype se charge à l’approche de cette zone.</p>
        )}
      </div>
    </Section>
  );
}
