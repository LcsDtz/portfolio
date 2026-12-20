import { A, C, D, Dots, L, Note, Sketch } from './kit.jsx';
import { roughRect } from './rough.js';

// Schéma : un agent généraliste surchargé contre des agents spécialisés qui chargent leurs Skills à la demande.
export default function MethodSchema() {
  const spec = [70, 170, 270];
  return (
    <Sketch viewBox="0 0 680 340" label="Schéma comparant un agent généraliste qui charge tout le contexte à des agents spécialisés qui ne chargent que leurs Skills, derrière des permissions">
      {/* gauche : généraliste */}
      {C(120, 170, 54, 3)}
      {C(120, 170, 46, 4, { opacity: 0.5 })}
      <Note x={120} y={166} anchor="middle">un agent</Note>
      <Note x={120} y={182} anchor="middle">pour tout</Note>
      {[[30, 60], [120, 24], [210, 60], [14, 170], [226, 170], [30, 282], [120, 316], [210, 282]].map(([x, y], k) => {
        const dx = 120 - x, dy = 170 - y, n = Math.hypot(dx, dy);
        return (
          <g key={k}>
            {A(x + (dx / n) * 14, y + (dy / n) * 14, 120 - (dx / n) * 60, 170 - (dy / n) * 60, 50 + k)}
            <circle cx={x} cy={y} r="3" fill="currentColor" stroke="none" />
          </g>
        );
      })}
      <Note x={20} y={14}>git, tests, SQL, SEO…</Note>
      <Note x={20} y={336}>tout le contexte, tout le temps</Note>

      <Dots d="M290 20v300" />

      {/* droite : spécialistes */}
      {C(330, 170, 22, 21)}
      <Note x={330} y={174} anchor="middle" size={11}>besoin</Note>
      {spec.map((y, k) => (
        <g key={y}>
          {A(352, 170 + (y - 170) * 0.25, 424, y - (y === 170 ? 0 : (y - 170) * 0.1), 60 + k)}
          {C(452, y, 28, 30 + k)}
          <Note x={452} y={y + 4} anchor="middle" size={12}>{['agent', 'agent', 'agent'][k]}</Note>
          {/* garde-fou de permissions */}
          <D d={`M500 ${y - 16}v32`} i={k + 3} strokeWidth="2.6" />
          <D d={`M508 ${y - 4}h8v-6a8 8 0 0 0-16 0v6z M506 ${y - 4}h12v10h-12z`} i={k + 3} transform={`translate(0 ${y - y + 0})`} />
          {A(482, y, 512, y, 70 + k)}
          {[-16, 0, 16].map((o, j) => (
            <D key={j} d={roughRect(540, y + o - 6, 22, 11, 90 + k * 4 + j)} i={k + j + 3} />
          ))}
        </g>
      ))}
      <Note x={300} y={14}>des spécialistes</Note>
      <Note x={500} y={40}>permissions</Note>
      <Note x={534} y={324}>Skills, à la demande</Note>
      <Note x={300} y={336}>moins de contexte, moins d’erreurs</Note>
      {L(300, 326, 300, 326, 1)}
    </Sketch>
  );
}
