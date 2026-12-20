import Brain from '../../assets/illustrations/Brain.jsx';
import { roughEllipse } from '../../assets/illustrations/rough.js';
import { site } from '../../data/site.js';
import { Button } from '../ui/ui.jsx';

const ring = roughEllipse(100, 50, 96, 44, 8, 2);

export default function Hero() {
  return (
    <section id="top" className="hero is-in" aria-labelledby="hero-title">
      <div className="hero__marks" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="wrap hero__grid">
        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">Oui, c’est</span>
          <span className="hero__line hero__line--2">
            <span className="hero__hundred">
              100%
              <svg className="hero__ring" viewBox="0 0 200 100" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d={ring} pathLength="1" className="d" />
              </svg>
            </span>{' '}
            IA.
          </span>
        </h1>

        <div className="hero__art">
          <Brain />
        </div>

        <p className="hero__scribble hand" aria-hidden="true">
          …avec un développeur dedans.
        </p>

        <div className="hero__copy">
          <p className="hero__lead">
            Mais derrière chaque agent, chaque automatisation et chaque ligne de code, il y a une architecture, des choix
            techniques et un développeur.
          </p>
          <p className="hero__profile">
            <strong>{site.name}</strong>, développeur backend PHP / Symfony. Passionné par l’architecture logicielle,
            l’automatisation et la conception d’agents IA spécialisés.
          </p>
          <div className="hero__cta">
            <Button href="#agents" icon="arrow">Découvrir mes projets</Button>
            <Button href={site.cv} download icon="download" variant="line">Télécharger mon CV</Button>
            <a className="textlink" href="#contact">Me contacter</a>
          </div>
        </div>
      </div>
    </section>
  );
}
