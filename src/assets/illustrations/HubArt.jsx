import { A, C, D, Dots, Note, Sketch } from './kit.jsx';

// Transition visuelle : six agents spécialisés convergent vers une seule interface.
const NODES = [
  { x: 60, label: 'Git', mark: 'M-5 -9v18M-5 1c0-7 10-3 10-10' },
  { x: 164, label: 'Tests', mark: 'M-8 0l5 6l11-12' },
  { x: 268, label: 'SQL', mark: 'M-8 -5c0-4 16-4 16 0s-16 4-16 0v10c0 4 16 4 16 0v-10' },
  { x: 372, label: 'Revue', mark: 'M-3 -3a5 5 0 1 0 0.1 0M1 1l8 8' },
  { x: 476, label: 'Métier', mark: 'M-9 -6h18v12h-18zM-3 -6v12' },
  { x: 580, label: 'SEO', mark: 'M-8 -6h16M-8 0h16M-8 6h10' },
];

export default function HubArt() {
  return (
    <Sketch viewBox="0 0 640 190" label="Croquis : six agents spécialisés, Git, tests, SQL, revue de code, métier et SEO, reliés par des pointillés à une seule fenêtre d’interface">
      {NODES.map(({ x, label, mark }, k) => (
        <g key={label}>
          {C(x, 36, 22, 200 + k)}
          <g transform={`translate(${x} 36)`}>
            <D d={mark} i={k} />
          </g>
          <Note x={x} y={84} anchor="middle" size={14}>{label}</Note>
          <Dots d={`M${x} 96Q${x} 128 320 140`} i={k} />
        </g>
      ))}
      {A(320, 142, 320, 164, 230)}
      <D d="M196 190V172c0-3 3-4 6-4h236c3 0 6 1 6 4v18" i={3} />
      <circle cx="214" cy="179" r="2" fill="currentColor" stroke="none" />
      <circle cx="224" cy="179" r="2" fill="currentColor" stroke="none" />
      <circle cx="234" cy="179" r="2" fill="currentColor" stroke="none" />
      <Note x={346} y={158} size={14}>une seule interface</Note>
    </Sketch>
  );
}
