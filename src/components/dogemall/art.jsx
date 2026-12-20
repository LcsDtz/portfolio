// Illustrations originales de la démonstration : visages de chiens et « photos » dessinées en SVG.
// Aucune image tierce n'est utilisée ; tout est déterminé par un identifiant de race, donc stable.

const COATS = [
  ['#C9A27A', '#F0DEC3', '#8B6B4A'],
  ['#F1E6D2', '#FFF7E8', '#CDB899'],
  ['#3A3A40', '#8A8A93', '#1E1E22'],
  ['#B5651D', '#E9B27A', '#7A3F10'],
  ['#9AA3AD', '#E4E8EC', '#6D7681'],
  ['#E0BC7A', '#FAE9C4', '#B58F4C'],
  ['#F4F4F4', '#FFFFFF', '#C8C8C8'],
  ['#6B4A3A', '#C9A98F', '#3F2A20'],
];
const BACKS = ['#1F3A33', '#2A3550', '#42303F', '#3B3A28', '#233F4A', '#4A3328'];

const pick = (arr, n) => arr[Math.abs(n) % arr.length];
const mix = (id, k) => Math.abs(Math.imul(id * 2654435761 + k * 40503, 1597334677)) >>> 0;

export function DogFace({ id = 1, gear = null, bg = true, title }) {
  const coat = pick(COATS, mix(id, 1) % COATS.length);
  const ear = mix(id, 2) % 3; // 0 tombantes, 1 dressées, 2 rondes
  const patch = mix(id, 3) % 3 === 0;
  const tongue = mix(id, 4) % 2 === 0;
  const back = pick(BACKS, mix(id, 5));
  const [main, light, dark] = coat;
  return (
    <svg viewBox="0 0 100 100" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} className="dg-face">
      {bg && <rect width="100" height="100" fill={back} />}
      {ear === 0 && (
        <>
          <ellipse cx="22" cy="48" rx="11" ry="24" fill={dark} transform="rotate(14 22 48)" />
          <ellipse cx="78" cy="48" rx="11" ry="24" fill={dark} transform="rotate(-14 78 48)" />
        </>
      )}
      {ear === 1 && (
        <>
          <path d="M22 50 L28 14 L46 34 Z" fill={dark} />
          <path d="M78 50 L72 14 L54 34 Z" fill={dark} />
          <path d="M27 40 L30 22 L40 34 Z" fill={light} opacity=".55" />
          <path d="M73 40 L70 22 L60 34 Z" fill={light} opacity=".55" />
        </>
      )}
      {ear === 2 && (
        <>
          <circle cx="26" cy="30" r="12" fill={dark} />
          <circle cx="74" cy="30" r="12" fill={dark} />
        </>
      )}
      <ellipse cx="50" cy="57" rx="30" ry="28" fill={main} />
      {patch && <ellipse cx="62" cy="48" rx="11" ry="12" fill={dark} opacity=".85" />}
      <ellipse cx="50" cy="70" rx="16" ry="12" fill={light} />
      {tongue && <path d="M45 76 Q50 90 55 76 Z" fill="#E87C8B" />}
      <ellipse cx="50" cy="63" rx="5.5" ry="4" fill="#1B1B1F" />
      <circle cx="48.4" cy="61.8" r="1.1" fill="#fff" opacity=".7" />
      <path d="M50 67 V71 M44 72 Q50 76 56 72" stroke="#1B1B1F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="38" cy="50" r="3.6" fill="#1B1B1F" />
      <circle cx="62" cy="50" r="3.6" fill="#1B1B1F" />
      <circle cx="39.2" cy="48.8" r="1.1" fill="#fff" />
      <circle cx="63.2" cy="48.8" r="1.1" fill="#fff" />
      {gear === 'glasses' && (
        <g>
          <rect x="29" y="43" width="17" height="11" rx="4" fill="#111" />
          <rect x="54" y="43" width="17" height="11" rx="4" fill="#111" />
          <path d="M46 47 H54" stroke="#111" strokeWidth="2" />
          <path d="M31 45 l5 0 M56 45 l5 0" stroke="#fff" strokeWidth="1.2" opacity=".5" />
        </g>
      )}
      {gear === 'crown' && <path d="M33 30 L38 14 L45 25 L50 10 L55 25 L62 14 L67 30 Z" fill="#F2C94C" stroke="#B58F1C" strokeWidth="1.2" strokeLinejoin="round" />}
      {gear === 'hearts' && (
        <g fill="#FF5C7A">
          <path d="M14 22 q-5 -6 0 -9 q3 -2 5 1 q2 -3 5 -1 q5 3 0 9 l-5 5 z" />
          <path d="M80 14 q-4 -5 0 -7 q2 -1.500 4 .5 q2 -2 4 -.5 q4 2 0 7 l-4 4 z" transform="scale(.9) translate(8 4)" />
        </g>
      )}
    </svg>
  );
}

const SKIES = [
  ['#7FB8E8', '#D6EBFA'],
  ['#F6B27A', '#FBE3B8'],
  ['#9AA7B8', '#D9DFE6'],
  ['#4C5B8F', '#E9A3A0'],
];

// « Photo » fictive d'une rencontre : décor + chien. `variant` 0-3 change le ciel et le cadrage.
export function PhotoScene({ breedId, variant = 0, gear = null, label }) {
  const v = Math.abs(variant) % 4;
  const [top, bottom] = SKIES[v];
  const gid = `ps-${v}`;
  return (
    <svg viewBox="0 0 160 120" role="img" aria-label={label} className="dg-photo" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="160" height="120" fill={`url(#${gid})`} />
      {v === 3 ? <circle cx="128" cy="72" r="12" fill="#FFD9A0" /> : <circle cx={v === 1 ? 30 : 128} cy="24" r="10" fill={v === 2 ? '#EEF1F4' : '#FFF3B0'} opacity={v === 2 ? 0.6 : 1} />}
      <path d="M0 84 Q40 58 84 78 T160 70 V120 H0 Z" fill={v === 3 ? '#2E4A3A' : '#5FA36C'} />
      <path d="M0 98 Q50 80 100 96 T160 90 V120 H0 Z" fill={v === 3 ? '#243B2E' : '#4C8D5A'} />
      <g transform="translate(40 16) scale(.8)">
        <DogFace id={breedId} gear={gear} bg={false} />
      </g>
    </svg>
  );
}

export function Avatar({ hue = 150, name = '?', size = 44, ring = false }) {
  const letter = name.replace(/[^\p{L}]/gu, '').charAt(0).toUpperCase() || '?';
  return (
    <span className={`dg-avatar${ring ? ' dg-avatar--ring' : ''}`} style={{ width: size, height: size, background: `hsl(${hue} 38% 30%)`, fontSize: size * 0.42 }} aria-hidden="true">
      {letter}
    </span>
  );
}

export const Paw = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <ellipse cx="6" cy="11" rx="2.3" ry="3" />
    <ellipse cx="10.5" cy="6.5" rx="2.3" ry="3.2" />
    <ellipse cx="16" cy="6.5" rx="2.3" ry="3.2" />
    <ellipse cx="20" cy="11" rx="2.3" ry="3" />
    <path d="M12 12c-3.500 0-6 3.500-6 6 0 2 1.700 2.800 3.500 2.300 1-.3 1.700-.6 2.500-.6s1.500.3 2.500.6c1.800.5 3.500-.3 3.500-2.300 0-2.500-2.500-6-6-6z" />
  </svg>
);

const P = {
  home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 4v13',
  map: 'M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zm0-8.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10a7 7 0 0 1 14 0zm14-8a3 3 0 1 0 0-6m1 14h5a6 6 0 0 0-5-6',
  user: 'M12 12a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM4 21a8 8 0 0 1 16 0z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16l-4-4',
  heart: 'M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.700A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z',
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',
  plus: 'M12 5v14M5 12h14',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-2-4-2 .5-1.500-1L15 4h-4l-.5 2.500-1.500 1L7 7 5 11l2 1v1.500L5 14l2 4 2-.5 1.500 1L11 21h4l.5-2.500 1.500-1 2 .5 2-4-2-1z',
  sort: 'M4 7h10M4 12h7M4 17h4M17 5v14m0 0l-3-3m3 3l3-3',
  star: 'M12 3l2.700 5.600 6.200.9-4.500 4.300 1.100 6.100L12 17l-5.500 2.900 1.100-6.100L3.100 9.500l6.200-.9z',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
};
export const Icon = ({ name, size = 20, fill = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round">
    <path d={P[name]} />
  </svg>
);
