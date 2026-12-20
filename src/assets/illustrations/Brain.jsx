import { cerebellumFolds, cerebellumPath, dust, nodes, outline, stemPath, sulci, traces } from './brainData.js';
import { hatch } from './rough.js';

const ribs = hatch(318, 388, 56, 110, 7, 80);

// Cerveau dessiné en circuit imprimé : tracés, noeuds et poussière de points.
export default function Brain() {
  return (
    <svg className="sk brain" viewBox="0 0 600 530" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Illustration d’un cerveau dont les circonvolutions sont des circuits imprimés">
      <defs>
        <clipPath id="brain-clip">
          <path d={outline} />
        </clipPath>
        <clipPath id="stem-clip">
          <path d={stemPath} />
        </clipPath>
        <clipPath id="cb-clip">
          <path d={cerebellumPath} />
        </clipPath>
      </defs>
      {/* tronc + cervelet */}
      <path d={stemPath} fill="var(--bg)" strokeWidth="1.4" />
      <path d={ribs} strokeWidth="1" opacity=".55" clipPath="url(#stem-clip)" />
      <path d={cerebellumPath} fill="var(--bg)" strokeWidth="1.4" />
      {cerebellumFolds.map((d, k) => (
        <path key={k} d={d} strokeWidth="1" opacity=".55" />
      ))}
      {/* cerveau */}
      <path d={outline} fill="var(--bg-2)" strokeWidth="1.7" className="d" pathLength="1" />
      <path d={outline} strokeWidth="3.4" strokeDasharray="0.1 8.5" opacity=".75" transform="translate(300 225) scale(1.045) translate(-300 -225)" />
      <g clipPath="url(#brain-clip)">
        {traces.map((d, k) => (
          <path key={k} d={d} pathLength="1" className="d trace" style={{ '--i': k * 0.7 }} strokeWidth="1.6" />
        ))}
        {nodes.map(([x, y, ring], k) => (
          <circle key={k} cx={x} cy={y} r={ring ? 4.4 : 2.6} fill={ring ? 'var(--bg-2)' : 'currentColor'} strokeWidth="1.4" className="node" style={{ '--i': k * 0.5 }} />
        ))}
        {sulci.map((d, k) => (
          <g key={k}>
            <path d={d} stroke="var(--bg-2)" strokeWidth="11" />
            <path d={d} strokeWidth="1.5" opacity=".8" />
          </g>
        ))}
      </g>
      <g className="dust" fill="currentColor" stroke="none">
        {dust.map(([x, y, r], k) => (
          <circle key={k} cx={x} cy={y} r={r} />
        ))}
      </g>
    </svg>
  );
}
