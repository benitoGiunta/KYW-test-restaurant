// Génère src/styles/tokens.css depuis DESIGN.md (source unique des jetons).
// Usage (racine du dépôt) : scripts/q.sh dmd-export-d npx -y @google/design.md export --format css-tailwind sites/le-brunchist-design-d-portfolio/DESIGN.md
//                           puis node sites/le-brunchist-design-d-portfolio/gen-tokens.mjs
// - @theme (Tailwind v4) → :root ; tailles de texte px → rem (respect de la taille de police du navigateur) ;
// - ajoute les jetons `motion` (non émis par l'export css-tailwind) lus dans le front matter.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const exported = readFileSync(join(here, '../../.logs/dmd-export-d.log'), 'utf8');
const design = readFileSync(join(here, 'DESIGN.md'), 'utf8');

let body = exported
  .replace(/^@theme \{/m, ':root {')
  .replace(/(--text-[\w-]+): (\d+(?:\.\d+)?)px;/g, (_, k, n) => `${k}: ${+(n / 16).toFixed(4)}rem;`)
  .replace(/\}\s*$/, '');

const motion = design.split('\nmotion:\n')[1].split('\ncomponents:\n')[0];
const lines = [];
for (const block of motion.split(/\n(?=  [\w-]+:\n)/)) {
  const name = block.match(/^ {2}([\w-]+):/)?.[1];
  if (!name) continue;
  for (const [, k, v] of block.matchAll(/^ {4}(duration|delay|timingFunction): (.+)$/gm)) {
    lines.push(`  --motion-${name}-${k === 'timingFunction' ? 'ease' : k}: ${v.trim()};`);
  }
}
const out = `/* GÉNÉRÉ depuis DESIGN.md par gen-tokens.mjs — ne pas éditer à la main. */\n${body.trimEnd()}\n  /* motion */\n${lines.join('\n')}\n}\n`;
writeFileSync(join(here, 'src/styles/tokens.css'), out);
console.log('tokens.css :', out.split('\n').length, 'lignes');
