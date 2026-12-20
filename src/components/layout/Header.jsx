import { useEffect, useRef, useState } from 'react';
import { nav, site } from '../../data/site.js';
import { useActiveSection, useScrollProgress } from '../../hooks/hooks.js';
import { Icon } from '../ui/ui.jsx';

const ids = nav.map((n) => n.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const barRef = useRef(null);
  const labelRef = useRef(null);
  const menuBtn = useRef(null);
  const active = useActiveSection(ids);
  useScrollProgress(barRef, labelRef);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.body.classList.add('no-scroll');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const links = nav.map((n) => (
    <li key={n.id}>
      <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} onClick={() => setOpen(false)}>
        {n.label}
      </a>
    </li>
  ));

  return (
    <>
    <header className="header" ref={barRef}>
      <div className="header__bar wrap">
        <a className="brand" href="#top" aria-label={`${site.name}, retour en haut`}>
          <span className="brand__mark" aria-hidden="true">LD</span>
          <span className="brand__name">{site.name}</span>
        </a>
        <nav className="header__nav" aria-label="Navigation principale">
          <ul>{links}</ul>
        </nav>
        <span className="header__scroll" aria-hidden="true">
          scroll <span ref={labelRef}>00</span>%
        </span>
        <button
          ref={menuBtn}
          className="header__burger"
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
      <div className="header__progress" aria-hidden="true" />
    </header>
    {/* hors du header : backdrop-filter y créerait un bloc conteneur pour le menu fixe */}
    <nav id="menu-mobile" className="menu" aria-label="Navigation mobile" hidden={!open}>
      <ul>{links}</ul>
      <a className="menu__cv" href={site.cv} download>
        Télécharger mon CV
      </a>
    </nav>
    </>
  );
}
