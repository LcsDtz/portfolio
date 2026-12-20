import { A, C, D, Dots, L, Note, Sketch } from './kit.jsx';
import { hatch, roughCircle, roughEllipse, roughRect } from './rough.js';

const VB = '0 0 320 220';

function GitArt() {
  return (
    <Sketch viewBox={VB} label="Croquis d’un graphe Git : une branche principale, une branche de fonctionnalité, un conflit et un bouclier">
      {L(20, 66, 300, 66, 2)}
      {[44, 104, 164].map((x, k) => C(x, 66, 7, 10 + k))}
      <D d={roughCircle(240, 66, 12, 21)} i={3} strokeDasharray=".02 .03" />
      <D d="M236 58l8 16M244 58l-8 16" i={4} />
      <D d="M107 73C118 98 128 126 150 138" i={2} />
      {L(150, 140, 214, 140, 7)}
      {[150, 214].map((x, k) => C(x, 140, 7, 30 + k))}
      <D d="M216 133C230 118 236 98 240 80" i={4} />
      <D d="M40 82C26 120 52 160 100 168" i={5} />
      <D d="M100 168l9-6M100 168l8 7" i={6} />
      <D d="M262 128l30 10v22c0 17-15 28-30 34-15-6-30-17-30-34v-22z" i={5} />
      <D d="M247 160l11 11 19-21" i={7} />
      <path d={hatch(232, 138, 30, 58, 5, 60)} strokeWidth=".8" opacity=".5" />
      <Note x={20} y={48}>main</Note>
      <Note x={148} y={166}>feature</Note>
      <Note x={254} y={40} rotate={-6}>conflit</Note>
      <Note x={52} y={198}>retour arrière</Note>
      <Note x={190} y={206}>push --force : non</Note>
    </Sketch>
  );
}

function TestsArt() {
  const rows = [58, 90, 122, 154];
  return (
    <Sketch viewBox={VB} label="Croquis d’une feuille de code reliée à une liste de tests cochés">
      <D d={roughRect(24, 28, 120, 164, 4)} i={0} />
      <path d={hatch(24, 28, 120, 164, 7, 55)} strokeWidth=".7" opacity=".35" />
      {[48, 64, 80, 96, 112, 128, 144, 160].map((y, k) => L(40, y, 40 + [70, 52, 84, 34, 64, 48, 76, 40][k], y, 8 + k))}
      {A(150, 110, 186, 110, 20)}
      {rows.map((y, k) => (
        <g key={y}>
          <D d={roughRect(196, y - 11, 20, 20, 40 + k)} i={k} />
          {k < 3 ? <D d={`M200 ${y - 1}l5 6 11-15`} i={k + 2} /> : <D d={`M201 ${y - 6}l9 11M210 ${y - 6}l-9 11`} i={6} />}
          {L(226, y, 226 + [64, 48, 58, 40][k], y, 50 + k)}
        </g>
      ))}
      <Dots d="M196 176h94" i={6} />
      <Note x={196} y={196}>0 · 100 · -1 : bornes</Note>
      <Note x={24} y={16}>code existant</Note>
      <Note x={230} y={24} rotate={4}>PHPUnit</Note>
    </Sketch>
  );
}

function DoctrineArt() {
  return (
    <Sketch viewBox={VB} label="Croquis d’une base de données reliée à des objets Doctrine et à un index">
      <D d={roughEllipse(70, 52, 44, 13, 3)} i={0} />
      <D d="M26 52v78M114 52v78" i={1} />
      <D d={roughEllipse(70, 92, 44, 13, 5, 1)} i={2} opacity=".6" />
      <D d={roughEllipse(70, 130, 44, 13, 9, 1)} i={3} />
      <path d={hatch(26, 52, 88, 78, 6, 70)} strokeWidth=".7" opacity=".3" />
      {A(122, 92, 170, 92, 12)}
      <D d={roughRect(176, 40, 110, 36, 14)} i={2} />
      <D d={roughRect(176, 108, 110, 36, 18)} i={3} />
      {L(231, 78, 231, 106, 22)}
      {L(186, 54, 226, 54, 24)}
      {L(186, 124, 236, 124, 25)}
      <Dots d="M186 62h60M186 132h40" i={5} />
      <D d="M44 168l28-18 28 18m-56 0h56" i={4} />
      <D d="M54 186l18-12 18 12" i={5} opacity=".7" />
      {[170, 186].map((y, k) => <circle key={y} cx={k ? 72 : 100} cy={y + 8} r="2.4" fill="currentColor" stroke="none" />)}
      <Note x={42} y={26}>SQL</Note>
      <Note x={178} y={30}>Order</Note>
      <Note x={178} y={162}>Customer, en jointure</Note>
      <Note x={108} y={204}>index ?</Note>
    </Sketch>
  );
}

function ReviewArt() {
  const lines = [
    [52, 'ctx', 96], [72, 'del', 70], [92, 'add', 108], [112, 'add', 80], [132, 'add', 100], [152, 'ctx', 60],
  ];
  return (
    <Sketch viewBox={VB} label="Croquis d’un diff relu à la loupe, avec trois niveaux de gravité">
      <D d={roughRect(20, 30, 176, 150, 6)} i={0} />
      {lines.map(([y, t, w], k) => (
        <g key={y}>
          {t === 'add' && <D d={`M32 ${y}h8M36 ${y - 4}v8`} i={k} />}
          {t === 'del' && <D d={`M32 ${y}h8`} i={k} />}
          {L(50, y, 50 + w, y, 60 + k)}
        </g>
      ))}
      <path d={hatch(20, 80, 176, 20, 6, 45)} strokeWidth=".6" opacity=".28" />
      <D d={roughCircle(150, 122, 28, 9)} i={3} />
      <D d="M170 142l26 26" i={4} w="3" />
      {/* niveaux */}
      <D d={roughCircle(240, 50, 13, 31)} i={2} fill="currentColor" fillOpacity=".9" />
      <D d="M240 86l15 26h-30z" i={3} strokeDasharray=".05 .04" />
      <D d={roughCircle(240, 152, 13, 33)} i={4} strokeDasharray=".01 .035" />
      <Note x={262} y={55}>CRITICAL</Note>
      <Note x={262} y={106}>WARNING</Note>
      <Note x={262} y={157}>SUGGESTION</Note>
      <Note x={22} y={196}>commente, ne modifie rien</Note>
      <Note x={22} y={20}>diff d’une MR</Note>
    </Sketch>
  );
}

function BusinessArt() {
  return (
    <Sketch viewBox={VB} label="Croquis d’une bulle de demande transformée en ticket structuré">
      <D d="M30 40c0-8 6-12 14-12h84c8 0 14 4 14 12v54c0 8-6 12-14 12H72l-22 24v-24h-6c-8 0-14-4-14-12z" i={0} />
      <D d="M44 52c10-8 14 6 24-2s16 6 26-2 14 6 22 0M44 72c12-6 18 8 30 0s20 6 32 0M44 90c8-4 14 6 24 0" i={2} />
      {A(150, 76, 184, 76, 15)}
      <D d={roughRect(190, 24, 100, 148, 16)} i={2} />
      <path d={hatch(190, 24, 100, 24, 5, 45)} strokeWidth=".8" opacity=".5" />
      {L(190, 48, 290, 48, 17)}
      {[70, 96, 122, 148].map((y, k) => (
        <g key={y}>
          <D d={roughRect(200, y - 8, 12, 12, 70 + k)} i={k + 3} />
          {k < 3 && <D d={`M202 ${y - 2}l3 4 6-9`} i={k + 4} />}
          {L(222, y - 2, 222 + [54, 40, 58, 34][k], y - 2, 80 + k)}
        </g>
      ))}
      <Note x={30} y={20}>demande floue</Note>
      <Note x={194} y={192}>critères · tâches · questions</Note>
      <Note x={30} y={176} rotate={-3}>« un truc pour les PDF ? »</Note>
    </Sketch>
  );
}

function SeoArt() {
  const pts = [[28, 176], [70, 164], [112, 168], [150, 134], [196, 112], [244, 76], [290, 44]];
  return (
    <Sketch viewBox={VB} label="Croquis d’une courbe de trafic qui monte, d’un plan d’article et d’une loupe">
      <D d="M24 24v156h272" i={0} />
      <path d={'M' + pts.map((p) => p.join(' ')).join('L')} className="dotline" strokeWidth="2.2" style={{ '--i': 2 }} />
      {pts.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={k === pts.length - 1 ? 5 : 3} fill={k === pts.length - 1 ? 'var(--bg)' : 'currentColor'} />)}
      <D d={roughRect(40, 34, 84, 62, 3)} i={1} />
      {L(50, 48, 92, 48, 4, { strokeWidth: 2.6 })}
      {L(50, 64, 110, 64, 5)}
      {L(50, 76, 100, 76, 6)}
      {L(50, 88, 112, 88, 7)}
      <D d={roughCircle(184, 56, 18, 12)} i={3} />
      <D d="M197 69l16 16" i={4} w="3" />
      <Note x={42} y={26}>H1, H2, maillage</Note>
      <Note x={150} y={206}>mots-clés → contenu → publication</Note>
      <Note x={206} y={40} rotate={-8}>requête ?</Note>
    </Sketch>
  );
}

export const agentArt = { git: GitArt, tests: TestsArt, doctrine: DoctrineArt, review: ReviewArt, business: BusinessArt, seo: SeoArt };
