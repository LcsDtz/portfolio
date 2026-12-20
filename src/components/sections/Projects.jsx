import { projectArt } from '../../assets/illustrations/ProjectArt.jsx';
import { projects } from '../../data/projects.js';
import { useInView } from '../../hooks/hooks.js';
import Section from '../layout/Section.jsx';
import { Tags } from '../ui/ui.jsx';

function Project({ p }) {
  const Art = projectArt[p.art];
  const [ref, seen] = useInView({ threshold: 0.3 });
  return (
    <li ref={ref} className={`project${seen ? ' is-in' : ''}`}>
      <div className="project__art">
        <Art />
      </div>
      <div className="project__body">
        <p className="project__ctx hand">{p.context}</p>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <Tags items={p.tech} />
        {p.link && (
          <a className="project__link" href={p.link.href}>
            {p.link.label}
          </a>
        )}
        {p.more && (
          <details className="project__more">
            <summary>{p.more.title}</summary>
            <h4 className="project__h">{p.more.stepsTitle}</h4>
            <ol className="project__steps">
              {p.more.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="project__extra">{p.more.extra}</p>
            <h4 className="project__h">{p.more.limitsTitle}</h4>
            <ul className="project__limits-list">
              {p.more.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </li>
  );
}

export default function Projects() {
  return (
    <Section id="projets" title="Autres projets" note="la même démarche, avant les agents">
      <ul className="projects">
        {projects.map((p) => (
          <Project key={p.id} p={p} />
        ))}
      </ul>
    </Section>
  );
}
