import { lazy, Suspense } from 'react';
import { agentArt } from '../../assets/illustrations/AgentArt.jsx';
import { useInView } from '../../hooks/hooks.js';
import { Tags } from '../ui/ui.jsx';
import AgentDemo from './AgentDemo.jsx';
import { agentRepos } from '../../data/repos.js';

// La démo SEO (article complet + données enregistrées) n'est chargée que lorsque la fiche est ouverte.
const SeoDemo = lazy(() => import('./SeoDemo.jsx'));

export default function AgentPlate({ agent, tabId }) {
  const Art = agentArt[agent.id];
  const repo = agentRepos[agent.id];
  const [ref, seen] = useInView({ threshold: 0.01 });
  return (
    <article
      ref={ref}
      className={`plate${seen ? ' is-in' : ''}`}
      role="tabpanel"
      id={`panel-${agent.id}`}
      aria-labelledby={tabId}
      tabIndex={-1}
    >
      <div className="plate__top">
        <div className="plate__art">
          <Art />
        </div>
        <div className="plate__intro">
          <p className="plate__cat hand">{agent.category === 'dev' ? 'Développement' : 'Métier'}</p>
          <h3>{agent.name}</h3>
          <p className="plate__tagline">{agent.tagline}</p>
          <h4 className="plate__h">Le problème</h4>
          <p>{agent.problem}</p>
        </div>
      </div>

      <div className="plate__cols">
        <div>
          <h4 className="plate__h">Ce qu’il fait</h4>
          <ul className="plate__features">
            {agent.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div className="plate__side">
          {agent.skills.length > 0 && (
            <>
              <h4 className="plate__h">{agent.skills.length} Skills</h4>
              <Tags items={agent.skills} />
              {agent.skillsNote && <p className="plate__small">{agent.skillsNote}</p>}
            </>
          )}
          {agent.rules && (
            <>
              <h4 className="plate__h">Volontairement non intrusif</h4>
              <ul className="plate__rules">
                {agent.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </>
          )}
          {agent.env.length > 0 && (
            <>
              <h4 className="plate__h">Environnement</h4>
              <Tags items={agent.env} />
            </>
          )}
          {agent.status && <p className="plate__status">{agent.status}</p>}
        </div>
      </div>

      {agent.context && (
        <aside className="plate__context">
          <h4 className="plate__h">En contexte</h4>
          <p>{agent.context}</p>
        </aside>
      )}

      {repo && (
        <div className="plate__repo">
          <a className="plate__src" href={repo.url} target="_blank" rel="noopener noreferrer">
            Consulter le code source<span className="sr-only"> de {repo.name} sur GitHub (nouvel onglet)</span>
          </a>
          <ul className="plate__repo-links" aria-label={`Accès direct dans le dépôt ${repo.name}`}>
            {repo.extra.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {agent.id === 'seo' ? (
        <Suspense fallback={<p className="demo__empty hand">Chargement de la démonstration…</p>}>
          <SeoDemo key={agent.id} />
        </Suspense>
      ) : (
        <AgentDemo key={agent.id} demo={agent.demo} />
      )}
    </article>
  );
}
