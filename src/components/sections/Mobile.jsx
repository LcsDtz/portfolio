import { lazy, Suspense } from 'react';
import { concept, features, skills, stack } from '../../data/dogemall/project.js';
import { useInView } from '../../hooks/hooks.js';
import Section from '../layout/Section.jsx';

// La simulation (composants, données, carte, feuille de style) n'est chargée qu'à l'approche de la section.
const PhoneDemo = lazy(() => import('../dogemall/PhoneDemo.jsx'));

export default function Mobile() {
  const [stageRef, near] = useInView({ rootMargin: '700px 0px', threshold: 0 });
  return (
    <Section id="mobile" title="Développement mobile : Dog’Em’All" note="une application React Native, jouable ici" className="section--mobile">
      <div className="mob__intro">
        <p className="mob__lead">
          Dog’Em’All est une application mobile React Native / Expo que je développe : on y collectionne ses rencontres avec des chiens (catalogue de races, photos, carte, amis, progression). Je la présente ici pour sa construction technique.
        </p>
        <p className="mob__private">
          <strong>Code source privé — Démonstration accessible en ligne.</strong> La simulation ci-dessous est une réécriture web, indépendante de l’application et de ses données.
        </p>
      </div>

      <div id="demo-dogemall" className="mob__demo" ref={stageRef}>
        <h3 className="mob__h">Voir la démonstration interactive</h3>
        {near ? (
          <Suspense fallback={<p className="mob__ph hand">Chargement de la démonstration…</p>}>
            <PhoneDemo />
          </Suspense>
        ) : (
          <p className="mob__ph hand">La démonstration se charge à l’approche de cette zone.</p>
        )}
      </div>

      <div className="mob__cols">
        <div>
          <h3 className="mob__h">Fonctionnalités développées</h3>
          <ul className="mob__list">
            {features.map(([t, d]) => (
              <li key={t}>
                <strong>{t}</strong>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mob__h">Stack technique</h3>
          <dl className="mob__stack">
            {stack.map(([k, items]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
          <p className="mob__small">Liste établie d’après le code et les dépendances du projet ; rien n’y est ajouté.</p>

          <h3 className="mob__h">Réel ou simulé</h3>
          <p className="mob__small">
            Les fonctionnalités ci-contre sont présentes dans le code. La démonstration ajoute, d’après le concept initial et sans qu’elles soient confirmées dans le code :
          </p>
          <ul className="mob__concept">
            {concept.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="mob__small">
            Toutes les données (profil, amis, photos, dates, lieux) sont inventées. Les illustrations de chiens sont dessinées pour la démonstration. Aucun paiement n’est possible.
          </p>
        </div>
      </div>

      <h3 className="mob__h">Ce que le projet permet de constater</h3>
      <ul className="mob__skills">
        {skills.map(([t, d]) => (
          <li key={t}>
            <strong>{t}</strong>
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
