// Génère src/data/dogemall/breeds.js à partir du catalogue de races de l'application mobile.
// Usage : npm run gen:dogemall -- <chemin vers assets/data/dogs.json>
// On ne garde que les faits (nom, poids, taille, origine, caractère, description) : les URL d'images
// de tiers sont volontairement écartées, la démonstration dessine ses propres illustrations.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = process.argv[2];
if (!src) {
  console.error('Usage : npm run gen:dogemall -- <chemin vers dogs.json>');
  process.exit(1);
}

const raw = JSON.parse(readFileSync(resolve(src), 'utf8'));
const rows = raw.map((d, i) => [
  i + 1,
  String(d.nom ?? '').trim(),
  String(d.poids ?? '').trim(),
  String(d.taille ?? '').trim(),
  String(d.origine ?? '').trim().toUpperCase(),
  String(d.caracteres ?? '')
    .split(';')
    .map((t) => t.trim())
    .filter(Boolean),
  String(d.description ?? '').trim(),
]);

const out = `// Fichier généré par scripts/gen-dogemall-breeds.mjs — ne pas modifier à la main.
// Catalogue de races (${rows.length} entrées) : faits généraux uniquement, aucune image tierce.
const raw = ${JSON.stringify(rows)};

const maxOf = (s) => Math.max(0, ...(s.match(/\\d+(?:[.,]\\d+)?/g) ?? []).map((n) => parseFloat(n.replace(',', '.'))));

export const breeds = raw.map(([id, name, weight, height, origin, traits, desc]) => {
  const h = maxOf(height);
  return { id, name, weight, height, origin, traits, desc, size: h === 0 ? 'm' : h <= 35 ? 's' : h <= 55 ? 'm' : 'l' };
});

export const TOTAL_BREEDS = breeds.length;
`;

const target = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/dogemall/breeds.js');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, out, 'utf8');
console.log(`${rows.length} races écrites dans ${target} (${Math.round(out.length / 1024)} Ko)`);
