// Génère src/data/seoDemo.js à partir de sorties RÉELLES du SEO Content Agent (dépôt seo-content-agent, tests/examples/).
// Aucune donnée n'est inventée ici : le script découpe les quatre parties (analyse, plan, article, vérification)
// et vérifie que chaque titre du plan existe dans l'article.
//
// Usage : npm run gen:seo -- <dossier du dépôt seo-content-agent>
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = process.argv[2];
if (!repo) {
  console.error('Usage : npm run gen:seo -- <dossier du dépôt seo-content-agent>');
  process.exit(2);
}

const SOURCES = [
  {
    id: 'courant',
    label: 'Sujet courant',
    file: 'tests/examples/article-complet-proteines.md',
    prompt: 'Rédige un article sur le petit-déjeuner riche en protéines.',
    runDate: '2026-12-20',
  },
  {
    id: 'rare',
    label: 'Sujet peu documenté',
    file: 'tests/examples/sujet-peu-documente.md',
    prompt: 'Rédige un article sur l’entretien de la machine à café Brewmatic Q-7.',
    note: 'Produit fictif : l’agent n’a aucune source. Il écrit un guide général, annonce sa limite et marque ce qui reste à vérifier.',
    // Formes étendues du mot-clé réellement employées dans l'article (vérifiées plus bas).
    variants: ['entretien de la machine à café Brewmatic Q-7'],
    runDate: '2026-12-20',
  },
];

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const words = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;

function splitParts(text) {
  const parts = {};
  let cur = null;
  for (const line of text.split(/\r?\n/)) {
    const m = /^\*\*([1-4])\.\s*(.+?)\*\*\s*$/.exec(line.trim());
    if (m) {
      cur = Number(m[1]);
      parts[cur] = [];
    } else if (cur) parts[cur].push(line);
  }
  return Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, v.join('\n').trim()]));
}

/** Puces de premier niveau, avec leurs sous-puces. */
function bullets(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const top = /^[-*]\s+(.*)$/.exec(line);
    const sub = /^\s{2,}[-*]\s+(.*)$/.exec(line);
    if (top) out.push({ text: top[1].trim(), sub: [] });
    else if (sub && out.length) out[out.length - 1].sub.push(sub[1].trim());
  }
  return out;
}

function parseArticle(md) {
  let h1 = '';
  const intro = [];
  const sections = [];
  let target = intro;
  let list = null;
  const flush = () => {
    list = null;
  };
  let para = [];
  const flushPara = () => {
    if (para.length) target.push({ t: 'p', text: para.join(' ').trim() });
    para = [];
  };
  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const h = /^(#{1,3})\s+(.*)$/.exec(line);
    if (h) {
      flushPara();
      flush();
      if (h[1].length === 1) h1 = h[2].trim();
      else {
        const s = { id: `s${sections.length}`, level: h[1].length, title: h[2].trim(), blocks: [] };
        sections.push(s);
        target = s.blocks;
      }
      continue;
    }
    const ol = /^(\d+)\.\s+(.*)$/.exec(line);
    const ul = /^[-*]\s+(.*)$/.exec(line);
    if (ol || ul) {
      flushPara();
      const kind = ol ? 'ol' : 'ul';
      if (!list || list.t !== kind) {
        list = { t: kind, items: [], ...(ol ? { start: Number(ol[1]) } : {}) };
        target.push(list);
      }
      list.items.push((ol ? ol[2] : ul[1]).trim());
      continue;
    }
    if (!line.trim()) {
      flushPara();
      continue;
    }
    flush();
    para.push(line.trim());
  }
  flushPara();
  return { h1, intro, sections };
}

function parsePlan(text) {
  const plan = { h1: '', intro: '', entries: [] };
  for (const line of text.split('\n')) {
    const m = /^\s*[-*]\s*(H1|Introduction|H2|H3)\s*:\s*(.*)$/i.exec(line);
    if (!m) continue;
    const [title, ...rest] = m[2].split(/\s[—–]\s/);
    const kind = m[1].toUpperCase();
    if (kind === 'H1') plan.h1 = title.trim();
    else if (kind === 'INTRODUCTION') plan.intro = m[2].trim();
    else plan.entries.push({ level: Number(kind[1]), title: title.trim(), intent: rest.join(' — ').trim().replace(/\.$/, '') });
  }
  return plan;
}

const demos = SOURCES.map((src) => {
  const raw = readFileSync(join(repo, src.file), 'utf8');
  const parts = splitParts(raw);
  for (const n of [1, 2, 3, 4]) if (!parts[n]) throw new Error(`${src.file} : partie ${n} absente`);

  const analysis = bullets(parts[1]).map((b) => {
    const m = /^([^:]+?)\s*:\s*(.*)$/.exec(b.text);
    return m ? { k: m[1].trim(), v: m[2].trim() } : { k: '', v: b.text };
  });
  const plan = parsePlan(parts[2]);
  const article = parseArticle(parts[3]);

  // chaque titre du plan existe dans l'article, dans l'ordre, au même niveau
  if (plan.entries.length !== article.sections.length) throw new Error(`${src.file} : ${plan.entries.length} entrées de plan pour ${article.sections.length} sections`);
  plan.entries.forEach((e, i) => {
    const s = article.sections[i];
    if (norm(e.title) !== norm(s.title) || e.level !== s.level) throw new Error(`${src.file} : plan/article divergent à « ${e.title} »`);
    e.id = s.id;
    const own = s.blocks.map((b) => (b.text ? b.text : b.items.join(' '))).join(' ');
    // mots de la section, sous-sections comprises
    let total = words(own);
    for (let j = i + 1; j < article.sections.length && article.sections[j].level > s.level; j++) {
      total += words(article.sections[j].blocks.map((b) => (b.text ? b.text : b.items.join(' '))).join(' '));
    }
    e.words = total;
    s.words = words(own);
  });

  const kw = analysis.find((a) => /mot-cl[ée] principal/i.test(a.k))?.v.replace(/\(.*?\)/g, '').replace(/\.$/, '').trim();
  const check = bullets(parts[4]).map((b) => ({ v: b.text, ...(b.sub.length ? { sub: b.sub } : {}) }));
  const articleWords = words(parts[3]);
  // Formes du mot-clé réellement présentes dans l'article : l'expression exacte si elle y figure, plus les variantes déclarées.
  for (const v of src.variants || []) {
    if (!norm(parts[3]).includes(norm(v))) throw new Error(`${src.file} : la variante « ${v} » n'apparaît pas dans l'article`);
  }
  const forms = [kw, ...(src.variants || [])].filter((f) => norm(parts[3]).includes(norm(f)));
  if (!forms.some((f) => norm(article.h1).includes(norm(f)))) throw new Error(`${src.file} : aucune forme du mot-clé dans le H1`);

  return {
    id: src.id,
    label: src.label,
    prompt: src.prompt,
    note: src.note || '',
    runDate: src.runDate,
    source: src.file,
    keyword: kw,
    forms,
    analysis,
    plan,
    article,
    check,
    stats: { articleWords, planTitles: plan.entries.length, planWords: words(parts[2]) },
  };
});

const here = dirname(fileURLToPath(import.meta.url));
const out = `// FICHIER GÉNÉRÉ par scripts/gen-seo-demo.mjs — ne pas modifier à la main.
// Contenu : sorties réelles, non retouchées, du SEO Content Agent (exécution du 20/12/2026, modèle de la session).
// La démonstration du site REJOUE ces résultats enregistrés ; aucun modèle n'est appelé dans le navigateur.
export const seoDemos = ${JSON.stringify(demos, null, 1)};
`;
writeFileSync(join(here, '..', 'src', 'data', 'seoDemo.js'), out, 'utf8');
for (const d of demos) console.log(`${d.id}: ${d.plan.entries.length} titres, ${d.stats.articleWords} mots d'article, mot-clé « ${d.keyword} »`);
