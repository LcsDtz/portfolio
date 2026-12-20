// Génère le cerveau "circuit imprimé" (tracés + noeuds) de façon déterministe.
// Usage : npm run gen:brain  ->  src/assets/illustrations/brainData.js
import { writeFileSync } from 'node:fs';
import { catmull, rng } from '../src/assets/illustrations/rough.js';

const cerebrum = [
  [66, 262], [76, 202], [114, 148], [176, 104], [252, 76], [338, 66], [426, 80], [494, 120],
  [534, 182], [546, 248], [530, 304], [486, 334], [432, 340], [396, 354], [356, 378], [304, 394],
  [244, 396], [184, 384], [132, 354], [92, 316],
];
const cerebellum = [[392, 352], [440, 346], [492, 354], [524, 384], [518, 420], [482, 446], [430, 452], [388, 434], [368, 398]];
const stem = [[312, 396], [350, 384], [366, 470], [340, 512], [322, 470]];

const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

// échantillonne une courbe Catmull-Rom fermée
function sample(pts, per = 10) {
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    for (let t = 0; t < per; t++) {
      const u = t / per, u2 = u * u, u3 = u2 * u;
      const f = (a) => 0.5 * (2 * p1[a] + (-p0[a] + p2[a]) * u + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * u2 + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * u3);
      out.push([f(0), f(1)]);
    }
  }
  return out;
}

// contour en festons (circonvolutions) : bosses arrondies séparées par de petits creux
function scallop(pts, amp = 5.5, period = 9) {
  const s = sample(pts, 12);
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  let len = 0;
  const res = [];
  for (let i = 0; i < s.length; i++) {
    const prev = s[(i - 1 + s.length) % s.length], next = s[(i + 1) % s.length], p = s[i];
    if (i) len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    let nx = next[1] - prev[1], ny = -(next[0] - prev[0]);
    const nl = Math.hypot(nx, ny) || 1;
    nx /= nl; ny /= nl;
    if (nx * (p[0] - cx) + ny * (p[1] - cy) < 0) { nx = -nx; ny = -ny; }
    const o = amp * Math.abs(Math.sin(len / period)) - amp * 0.35;
    if (i % 2 === 0) res.push([p[0] + nx * o, p[1] + ny * o]);
  }
  return res;
}

const centroid = (pts) => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
const scaled = (pts, k) => {
  const [cx, cy] = centroid(pts);
  return pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]);
};

const [cx, cy] = [305, 225];
const shrink = cerebrum.map(([x, y]) => [cx + (x - cx) * 0.94, cy + (y - cy) * 0.9]);
const ok = (x, y) => inside(shrink, x, y);

const G = 15;
const rnd = rng(20261220);
const used = new Set();
const key = (x, y) => `${x},${y}`;
const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
const paths = [];
const nodes = [];

for (let tries = 0, made = 0; tries < 9000 && made < 210; tries++) {
  let gx = Math.round((50 + rnd() * 520) / G) * G;
  let gy = Math.round((60 + rnd() * 350) / G) * G;
  if (!ok(gx, gy) || used.has(key(gx, gy))) continue;
  let d = Math.floor(rnd() * 4);
  if (rnd() < 0.25) d = 4 + Math.floor(rnd() * 4);
  const pts = [[gx, gy]];
  used.add(key(gx, gy));
  const len = 3 + Math.floor(rnd() * 11);
  for (let s = 0; s < len; s++) {
    if (rnd() < 0.3) {
      const cur = dirs[d];
      const cand = dirs.map((v, i) => [v, i]).filter(([v]) => v[0] * cur[0] + v[1] * cur[1] >= 0 && (v[0] !== cur[0] || v[1] !== cur[1]));
      d = cand[Math.floor(rnd() * cand.length)][1];
    }
    const [dx, dy] = dirs[d];
    const nx = gx + dx * G, ny = gy + dy * G;
    if (!ok(nx, ny) || used.has(key(nx, ny))) break;
    gx = nx; gy = ny;
    used.add(key(gx, gy));
    pts.push([gx, gy]);
  }
  if (pts.length < 4) {
    pts.forEach(([x, y]) => used.delete(key(x, y)));
    continue;
  }
  made++;
  paths.push('M' + pts.map(([x, y]) => `${x} ${y}`).join('L'));
  const end = pts[pts.length - 1], start = pts[0];
  nodes.push([end[0], end[1], rnd() < 0.5 ? 1 : 0]);
  if (rnd() < 0.45) nodes.push([start[0], start[1], 0]);
}

const outlinePts = scallop(cerebrum);
const dust = [];
for (let i = 0; i < 80; i++) {
  const a = rnd() * Math.PI * 2, r = 1.06 + rnd() * 0.26;
  const x = cx + Math.cos(a) * 262 * r, y = cy + Math.sin(a) * 175 * r + 25;
  if (!inside(cerebrum, x, y) && !inside(cerebellum, x, y)) dust.push([Math.round(x), Math.round(y), +(0.8 + rnd() * 1.4).toFixed(1)]);
}

// Sillons : fissure de Sylvius, sillon central, etc.
const sulci = [
  [[120, 330], [176, 318], [236, 296], [290, 262], [326, 226]],
  [[262, 74], [270, 128], [296, 178], [340, 214], [394, 232]],
  [[176, 106], [200, 168], [190, 232], [222, 284]],
  [[366, 70], [380, 126], [410, 166], [452, 186], [500, 178]],
  [[394, 232], [446, 244], [500, 276], [532, 300]],
];

const out = `// Fichier généré par scripts/gen-brain.mjs — ne pas éditer à la main.
export const outline = ${JSON.stringify(catmull(outlinePts, true))};
export const cerebellumPath = ${JSON.stringify(catmull(cerebellum, true))};
export const cerebellumFolds = ${JSON.stringify([0.82, 0.64, 0.46].map((k) => catmull(scaled(cerebellum, k), true)))};
export const stemPath = ${JSON.stringify(catmull(stem, true))};
export const sulci = ${JSON.stringify(sulci.map((s) => catmull(s)))};
export const traces = ${JSON.stringify(paths)};
export const nodes = ${JSON.stringify(nodes)};
export const dust = ${JSON.stringify(dust)};
`;
writeFileSync(new URL('../src/assets/illustrations/brainData.js', import.meta.url), out);
console.log(`brain: ${paths.length} tracés, ${nodes.length} noeuds, ${dust.length} points`);
