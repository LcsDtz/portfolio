import { A, C, D, Dots, L, Note, Sketch } from './kit.jsx';
import { hatch, roughRect } from './rough.js';

const VB = '0 0 280 170';

function MobileArt() {
  return (
    <Sketch viewBox={VB} label="Croquis d’un téléphone relié à un service de données et à un paiement">
      <D d="M40 16h62c6 0 10 4 10 10v118c0 6-4 10-10 10H40c-6 0-10-4-10-10V26c0-6 4-10 10-10z" i={0} />
      {L(60, 26, 82, 26, 3, { strokeWidth: 2.4 })}
      <D d={roughRect(40, 40, 52, 30, 5)} i={2} />
      {L(40, 84, 92, 84, 6)}{L(40, 96, 78, 96, 7)}{L(40, 108, 86, 108, 8)}
      <path d={hatch(40, 40, 52, 30, 5, 45)} strokeWidth=".7" opacity=".4" />
      {A(120, 70, 166, 52, 10)}
      {A(120, 100, 166, 118, 11)}
      <D d="M178 36h60c5 0 8 3 8 8v14c0 5-3 8-8 8h-60c-5 0-8-3-8-8V44c0-5 3-8 8-8z" i={3} />
      <D d="M190 92h44v34h-44z M198 92v-8c0-8 14-8 14 0v8" i={4} />
      <circle cx="212" cy="110" r="2.6" fill="currentColor" stroke="none" />
      <Note x={178} y={30}>Supabase · RLS</Note>
      <Note x={168} y={146}>Stripe</Note>
      <Note x={30} y={164}>React Native</Note>
    </Sketch>
  );
}

function MigrationArt() {
  return (
    <Sketch viewBox={VB} label="Croquis de deux piles de blocs, de la version 4 vers la version 6">
      {[100, 76, 52].map((y, k) => <D key={y} d={roughRect(30, y, 74, 18, 20 + k)} i={k} />)}
      {[100, 76, 52, 28].map((y, k) => <D key={y} d={roughRect(176, y, 74, 18, 30 + k)} i={k + 2} />)}
      <path d={hatch(30, 52, 74, 66, 6, 50)} strokeWidth=".7" opacity=".35" />
      {A(112, 92, 168, 92, 40)}
      <Dots d="M176 28h74" />
      <Note x={52} y={44} size={22}>4</Note>
      <Note x={206} y={20} size={22}>6</Note>
      <Note x={118} y={80}>migrer</Note>
      <Note x={30} y={142}>API Platform</Note>
      <Note x={30} y={160}>en parallèle des évolutions</Note>
    </Sketch>
  );
}

function SeoProjectArt() {
  return (
    <Sketch viewBox={VB} label="Croquis d’une chaîne automatisée : idée, article, publication">
      {C(44, 60, 22, 5)}
      {C(140, 60, 22, 7)}
      {C(236, 60, 22, 9)}
      {A(68, 60, 114, 60, 12)}
      {A(164, 60, 210, 60, 13)}
      <D d="M34 60h20M44 50v20" i={2} />
      <D d="M130 50h20M130 60h20M130 70h12" i={3} />
      <D d="M226 66l8-14 8 14z M234 52v-10" i={4} />
      <Dots d="M26 110C70 150 210 150 254 110" />
      <path d="M254 110l-9 1M254 110l-2 9" strokeWidth="1.3" />
      <Note x={22} y={102}>idée</Note>
      <Note x={118} y={102}>article</Note>
      <Note x={208} y={102}>publié</Note>
      <Note x={72} y={162}>workflow automatisé</Note>
    </Sketch>
  );
}

// Boucle du bot Twitch : le chat s'accumule, la mémoire garde les derniers messages,
// une IA les analyse, un résumé revient dans le chat.
const CHAT_ROWS = [
  [50, 128, 0.35],
  [64, 150, 0.5],
  [78, 104, 0.65],
  [92, 168, 0.8],
  [106, 122, 0.9],
  [120, 146, 1],
];
const AI_NODES = [[282, 196], [282, 238], [322, 217], [362, 196], [362, 238], [400, 217]];
const AI_LINKS = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5], [0, 1]];

function BotArt() {
  return (
    <Sketch viewBox="0 0 460 300" label="Croquis en boucle : des messages de chat s’accumulent, sont gardés en mémoire, analysés par une IA, puis un message de résumé revient dans le chat">
      {/* 1. le chat, où les messages s'accumulent */}
      <Note x={22} y={14}>le chat Twitch</Note>
      <D d={roughRect(20, 22, 170, 112, 50)} i={0} />
      {L(20, 38, 190, 38, 54)}
      {C(31, 30, 2.6, 55)}{C(41, 30, 2.6, 56)}{C(51, 30, 2.6, 57)}
      {CHAT_ROWS.map(([y, end, o], k) => (
        <g key={y} opacity={o}>
          {C(32, y, 3.2, 60 + k)}
          {L(42, y, end, y, 70 + k)}
        </g>
      ))}

      {/* 2. la mémoire des derniers messages */}
      {A(196, 78, 244, 78, 80)}
      <Note x={256} y={14}>mémoire récente</Note>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} opacity={0.45 + k * 0.14}>
          <D d={roughRect(256, 24 + k * 19, 156, 13, 90 + k * 2)} i={k} />
          <path d={hatch(256, 24 + k * 19, 156, 13, 5, 45)} strokeWidth=".6" opacity=".35" />
        </g>
      ))}

      {/* 3. à intervalle régulier, vers l'analyse */}
      {A(334, 120, 334, 160, 100)}
      {C(300, 140, 9, 101)}
      <D d="M300 134v6l4 3" i={3} />
      <Note x={284} y={144} anchor="end" size={12}>toutes les N min</Note>

      {/* 4. l'analyse par un modèle d'IA */}
      <D d={roughRect(250, 168, 170, 96, 110)} i={2} />
      <path d={hatch(250, 168, 170, 96, 6, 45)} strokeWidth=".6" opacity=".22" />
      {AI_LINKS.map(([a, b], k) => L(...AI_NODES[a], ...AI_NODES[b], 120 + k, { strokeWidth: 1.1, opacity: 0.8 }))}
      {AI_NODES.map(([x, y], k) => (
        <g key={k}>
          {C(x, y, 7, 130 + k)}
          <circle cx={x} cy={y} r="2.2" fill="currentColor" stroke="none" />
        </g>
      ))}
      <Note x={252} y={284}>analyse par un modèle d’IA</Note>

      {/* 5. le résumé qui revient dans le chat */}
      {A(244, 216, 200, 216, 140)}
      <D d="M30 178c0-6 4-9 10-9h140c6 0 10 3 10 9v62c0 6-4 9-10 9H40c-6 0-10-3-10-9z" i={4} />
      <D d="M46 170l-8-14l22 14" i={5} />
      {L(44, 192, 150, 192, 150)}{L(44, 208, 122, 208, 151)}{L(44, 224, 98, 224, 152)}
      {C(166, 228, 9, 153)}
      <circle cx="163" cy="225" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="169" cy="225" r="1.2" fill="currentColor" stroke="none" />
      <path d="M162 231q4 4 8 0" strokeWidth="1.2" />
      <Note x={30} y={284}>un résumé, publié tout seul</Note>

      {/* 6. retour dans le chat */}
      <Dots d="M36 154C10 146 8 112 16 92" />
      <path d="M16 92l-5 9M16 92l7 7" strokeWidth="1.3" />
    </Sketch>
  );
}

export const projectArt = { mobile: MobileArt, migration: MigrationArt, seo: SeoProjectArt, bot: BotArt };
