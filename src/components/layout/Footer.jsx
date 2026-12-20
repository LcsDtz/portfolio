import { site } from '../../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="hand">Dessins SVG originaux. Site conçu avec Claude Code.</p>
        <a href="#top">Retour en haut</a>
      </div>
    </footer>
  );
}
