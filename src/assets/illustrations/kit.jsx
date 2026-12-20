// Briques communes des illustrations : traits qui se dessinent, annotations manuscrites.
import { roughArrow, roughCircle, roughLine } from './rough.js';

// Trait qui se dessine quand un parent porte la classe .is-in
// Un trait avec `strokeDasharray` devient un trait pointillé (apparition en fondu).
export function D({ d, i = 0, w, className = '', strokeDasharray, ...rest }) {
  return (
    <path
      d={d}
      pathLength="1"
      className={`${strokeDasharray ? 'dotline' : 'd'} ${className}`}
      style={{ '--i': i }}
      strokeWidth={w}
      strokeDasharray={strokeDasharray}
      {...rest}
    />
  );
}

// Trait pointillé (apparaît en fondu)
export function Dots({ d, i = 0, ...rest }) {
  return <path d={d} className="dotline" strokeDasharray="0.1 5.5" strokeWidth="2.2" style={{ '--i': i }} {...rest} />;
}

export function Note({ x, y, children, anchor = 'start', rotate = 0, size = 13 }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className="sk-note"
      fontSize={size}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  );
}

export function Sketch({ viewBox, label, children, className = '' }) {
  return (
    <svg
      className={`sk ${className}`}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

export const C = (cx, cy, r, seed, props) => <D key={`c${seed}${cx}${cy}`} d={roughCircle(cx, cy, r, seed)} i={seed % 7} {...props} />;
export const L = (x1, y1, x2, y2, seed = 3, props) => <D key={`l${seed}${x1}${y1}`} d={roughLine(x1, y1, x2, y2, seed)} i={seed % 6} {...props} />;
export const A = (x1, y1, x2, y2, seed = 3, props) => <D key={`a${seed}${x1}${y1}`} d={roughArrow(x1, y1, x2, y2, seed)} i={seed % 6} {...props} />;
