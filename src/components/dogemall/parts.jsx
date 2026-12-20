import { Icon } from './art.jsx';

export const Bar = ({ title, onBack, right, count }) => (
  <header className="dg-bar">
    {onBack ? (
      <button type="button" className="dg-bar__btn" onClick={onBack} aria-label="Retour">
        <Icon name="back" />
      </button>
    ) : (
      <span className="dg-bar__sp" />
    )}
    <h3 className="dg-bar__t">
      {title}
      {count != null && <span className="dg-pill">{count}</span>}
    </h3>
    <div className="dg-bar__r">{right}</div>
  </header>
);

export const Chip = ({ on, children, ...p }) => (
  <button type="button" aria-pressed={!!on} className={`dg-chip${on ? ' is-on' : ''}`} {...p}>
    {children}
  </button>
);

export const Toggle = ({ on, onChange, label }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} className={`dg-switch${on ? ' is-on' : ''}`} onClick={() => onChange(!on)}>
    <span />
  </button>
);

export const Tag = ({ children, tone }) => <span className={`dg-tag${tone ? ` dg-tag--${tone}` : ''}`}>{children}</span>;

export const XpBar = ({ value, max }) => (
  <div className="dg-xp" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label="Expérience dans le niveau">
    <span style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
  </div>
);
