import { experiences, formations } from '../../data/experiences.js';
import Section from '../layout/Section.jsx';
import { Tags } from '../ui/ui.jsx';

export default function Experience() {
  return (
    <Section id="parcours" title="Quatre ans, du site statique à l’API" note="du plus récent au plus ancien">
      <ol className="timeline">
        {experiences.map((e) => (
          <li key={e.id} className={`job${e.featured ? ' job--featured' : ''}`}>
            <span className="job__dot" aria-hidden="true" />
            <div className="job__meta">
              <time>{e.dates}</time>
              <span>{e.place}</span>
            </div>
            <div className="job__body">
              <h3>
                {e.role}
                <span className="job__company"> · {e.company}{e.short && e.short !== e.company ? ` (${e.short})` : ''}</span>
              </h3>
              <p className="job__summary">{e.summary}</p>
              <ul className="job__list">
                {e.missions.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              {e.result && <p className="job__result">{e.result}</p>}
              <Tags items={e.tech} />
            </div>
          </li>
        ))}
      </ol>

      <div className="formations">
        <h3 className="hand">Formation</h3>
        <ul>
          {formations.map((f) => (
            <li key={f.title}>
              <strong>{f.title}</strong>
              <span>
                {f.school}, {f.place}
              </span>
              <time>{f.dates}</time>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
