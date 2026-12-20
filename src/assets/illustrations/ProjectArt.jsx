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

function BotArt() {
  return (
    <Sketch viewBox={VB} label="Croquis d’un petit robot qui résume des bulles de discussion">
      <D d="M30 30c0-6 4-9 10-9h46c6 0 10 3 10 9v16c0 6-4 9-10 9H56l-12 11V55h-4c-6 0-10-3-10-9z" i={0} />
      <D d="M30 84c0-6 4-9 10-9h38c6 0 10 3 10 9v14c0 6-4 9-10 9H70l-10 10v-10h-20c-6 0-10-3-10-9z" i={1} />
      {L(42, 36, 80, 36, 3)}{L(42, 46, 66, 46, 4)}{L(42, 90, 70, 90, 5)}
      {A(112, 66, 150, 74, 14)}
      <D d="M160 58h74c6 0 10 4 10 10v48c0 6-4 10-10 10h-74c-6 0-10-4-10-10V68c0-6 4-10 10-10z" i={2} />
      {C(182, 90, 8, 15)}{C(212, 90, 8, 16)}
      <D d="M180 110h34" i={4} />
      <D d="M197 58V44M197 44h0" i={4} />
      {C(197, 40, 4, 17)}
      <Note x={156} y={150} rotate={-3}>résumé… humoristique</Note>
      <Note x={30} y={14}>le chat</Note>
    </Sketch>
  );
}

export const projectArt = { mobile: MobileArt, migration: MigrationArt, seo: SeoProjectArt, bot: BotArt };
