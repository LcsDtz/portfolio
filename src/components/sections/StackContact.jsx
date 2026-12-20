import { site, stack } from '../../data/site.js';
import Section from '../layout/Section.jsx';
import { Button, Icon } from '../ui/ui.jsx';

export function Stack() {
  return (
    <Section id="stack" title="Stack technique" note="ce que le CV et les projets permettent d’affirmer">
      <div className="stack">
        {stack.map((g, n) => (
          <section key={g.title} className="stack__col" aria-labelledby={`st-${n}`}>
            <h3 id={`st-${n}`}>{g.title}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" title="Un projet, une équipe ou un besoin à automatiser&nbsp;? Discutons-en." note="réponse par email" className="section--contact">
      <div className="contact">
        <div className="contact__cta">
          <Button href={`mailto:${site.email}`} icon="mail">Écrire à {site.name.split(' ')[0]}</Button>
          <Button href={site.cv} download icon="download" variant="line">Télécharger mon CV</Button>
        </div>
        <ul className="contact__list">
          <li>
            <span>Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <span>Localisation</span>
            <p>Lille, disponible dans toute la France, en télétravail ou en présentiel.</p>
          </li>
          {site.github && (
            <li>
              <span>GitHub</span>
              <a href={site.github} rel="noopener noreferrer" target="_blank"><Icon name="github" size={16} /> {site.github.replace('https://', '')}</a>
            </li>
          )}
          {site.repo && (
            <li>
              <span>Code de ce site</span>
              <a href={site.repo} rel="noopener noreferrer" target="_blank"><Icon name="github" size={16} /> {site.repo.replace('https://', '')}</a>
            </li>
          )}
          {site.linkedin && (
            <li>
              <span>LinkedIn</span>
              <a href={site.linkedin} rel="noopener noreferrer" target="_blank"><Icon name="linkedin" size={16} /> {site.linkedin.replace('https://', '')}</a>
            </li>
          )}
        </ul>
      </div>
    </Section>
  );
}
