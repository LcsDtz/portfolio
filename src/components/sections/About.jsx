import { facts } from '../../data/site.js';
import Section from '../layout/Section.jsx';

export default function About() {
  return (
    <Section id="a-propos" title="Un développeur backend qui a appris à construire avec l’IA" note="le contexte, avant les agents">
      <div className="about">
        <div className="about__text prose">
          <p>
            Je développe des API et des applications Symfony depuis 4 ans, sur des produits à fort trafic chez M6, Prisma
            Media et à la CNAM. J’ai transformé des plateformes existantes en architectures orientées API, migré une API de
            Symfony 4 vers Symfony 6 et nettoyé du code legacy en équipe Scrum.
          </p>
          <p>
            Côté front, je travaille avec React et React Native, dans une collaboration étroite entre back et front. J’ai
            aussi mené en indépendant une application mobile complète, du backend serverless aux paiements.
          </p>
          <p>
            L’IA est arrivée par le besoin : générer des contenus SEO, automatiser leur publication, outiller les équipes.
            Aujourd’hui, je conçois des agents spécialisés, pour le développement comme pour les équipes métier, avec des
            Skills ciblés, des permissions strictes et un contexte maîtrisé.
          </p>
        </div>
        <ul className="about__facts">
          {facts.map((f) => (
            <li key={f.big}>
              <strong>{f.big}</strong>
              <span>{f.small}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
