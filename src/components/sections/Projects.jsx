import { projectArt } from '../../assets/illustrations/ProjectArt.jsx';
import { projects } from '../../data/projects.js';
import { useInView } from '../../hooks/hooks.js';
import Section from '../layout/Section.jsx';
import { Tags } from '../ui/ui.jsx';

function Project({ p }) {
  const Art = projectArt[p.art];
  const [ref, seen] = useInView({ threshold: p.wide ? 0.12 : 0.3 });
  return (
    <li ref={ref} className={`project${p.wide ? ' project--wide' : ''}${seen ? ' is-in' : ''}`}>
      <div className="project__art">
        <Art />
      </div>
      <div className="project__body">
        <p className="project__ctx hand">{p.context}</p>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        {p.steps && (
          <>
            <h4 className="project__h">{p.stepsTitle}</h4>
            <ol className="project__steps">
              {p.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </>
        )}
        {p.extra && <p className="project__extra">{p.extra}</p>}
        <Tags items={p.tech} />
      </div>
      {p.limits && (
        <aside className="project__limits">
          <h4 className="project__h">{p.limitsTitle}</h4>
          <ul>
            {p.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </aside>
      )}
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
