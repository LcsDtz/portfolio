// Petits utilitaires pour obtenir un tracé "à la main" déterministe (pas de Math.random).
const f = (n) => Math.round(n * 10) / 10;

export function rng(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

export function catmull(pts, close = false) {
  const n = pts.length;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const get = (i) => (close ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const last = close ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

// Cercle tremblé, tracé en `passes` boucles légèrement décalées (effet crayon).
export function roughCircle(cx, cy, r, seed = 1, passes = 2) {
  const rnd = rng(seed);
  let d = '';
  for (let p = 0; p < passes; p++) {
    const n = 12, start = rnd() * Math.PI * 2, wob = r * 0.05;
    const pts = [];
    for (let i = 0; i <= n + 1; i++) {
      const a = start + (i / n) * Math.PI * 2 * 1.03;
      const rr = r + (rnd() - 0.5) * wob * 2;
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    d += catmull(pts);
  }
  return d;
}

export function roughEllipse(cx, cy, rx, ry, seed = 1, passes = 2) {
  const rnd = rng(seed);
  let d = '';
  for (let p = 0; p < passes; p++) {
    const n = 16, start = -0.5 + rnd() * 0.4;
    const pts = [];
    for (let i = 0; i <= n + 2; i++) {
      const a = start + (i / n) * Math.PI * 2;
      const k = 1 + (rnd() - 0.5) * 0.06 + (p ? 0.03 : 0);
      pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    d += catmull(pts);
  }
  return d;
}

export function roughLine(x1, y1, x2, y2, seed = 1) {
  const rnd = rng(seed);
  const mx = (x1 + x2) / 2 + (rnd() - 0.5) * 2.5;
  const my = (y1 + y2) / 2 + (rnd() - 0.5) * 2.5;
  return `M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`;
}

export function roughRect(x, y, w, h, seed = 1) {
  const o = 2.2;
  return [
    roughLine(x - o, y, x + w + o, y + 0.6, seed),
    roughLine(x + w, y - o, x + w - 0.6, y + h + o, seed + 1),
    roughLine(x + w + o, y + h, x - o, y + h - 0.6, seed + 2),
    roughLine(x, y + h + o, x + 0.6, y - o, seed + 3),
  ].join('');
}

// Flèche avec pointe dessinée à la main.
export function roughArrow(x1, y1, x2, y2, seed = 1) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
  const l = (s) => `M${f(x2)} ${f(y2)}L${f(x2 - Math.cos(a + s) * h)} ${f(y2 - Math.sin(a + s) * h)}`;
  return roughLine(x1, y1, x2, y2, seed) + l(0.45) + l(-0.45);
}

export function hatch(x, y, w, h, gap = 5, angle = 45) {
  let d = '';
  const t = Math.tan((angle * Math.PI) / 180);
  for (let i = -h / t; i < w; i += gap) {
    const xa = Math.max(0, i), xb = Math.min(w, i + h / t);
    const ya = h - (xa - i) * t, yb = h - (xb - i) * t;
    if (xb > xa) d += `M${f(x + xa)} ${f(y + ya)}L${f(x + xb)} ${f(y + yb)}`;
  }
  return d;
}
