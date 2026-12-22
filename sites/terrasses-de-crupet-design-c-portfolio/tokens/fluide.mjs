// Génère src/styles/fluid.css à partir de src/styles/tokens.css (lui-même exporté de DESIGN.md).
// Pour chaque rôle typographique : clamp(base, a·rem + b·vw, wide), interpolé entre 390 px et 1440 px.
// Préférence rem + vw (et non vw seul) pour que le zoom navigateur agisse (WCAG 1.4.4) ; wide ≤ 2,5 × base.
// Usage : node tokens/fluide.mjs (depuis le dossier du site).
import { readFileSync, writeFileSync } from 'node:fs';
const css = readFileSync('src/styles/tokens.css', 'utf8');
const get = (n) => { const m = css.match(new RegExp(`--${n}:\\s*([^;]+);`)); return m ? m[1].trim() : null; };
const roles = [...css.matchAll(/--text-base-([a-z0-9-]+):/g)].map((m) => m[1]);
const VMIN = 390 / 16, VMAX = 1440 / 16; // en rem
const r = (x) => +x.toFixed(4);
let wide = '';
let out = '/* GÉNÉRÉ par tokens/fluide.mjs depuis tokens.css (DESIGN.md). Ne pas éditer. */\n:root {\n';
for (const role of roles) {
  const lo = parseFloat(get(`text-base-${role}`)), hi = parseFloat(get(`text-wide-${role}`));
  if (hi > lo * 2.5) throw new Error(`${role}: max > 2,5 × min`);
  const slope = (hi - lo) / (VMAX - VMIN);
  const inter = lo - slope * VMIN;
  out += `  --fs-${role}: clamp(${lo}rem, ${r(inter)}rem + ${r(slope * 100)}vw, ${hi}rem);\n`;
  const llo = get(`leading-base-${role}`), lhi = get(`leading-wide-${role}`);
  out += `  --lh-${role}: ${llo};\n`;
  if (lhi !== llo) wide += `    --lh-${role}: ${lhi};\n`;
  const tw = get(`tracking-wide-${role}`), tb = get(`tracking-base-${role}`);
  if (tw || tb) out += `  --ls-${role}: ${tw || tb};\n`;
  out += `  --fw-${role}: ${get(`font-weight-wide-${role}`)};\n`;
  out += `  --ff-${role}: ${get(`font-wide-${role}`)};\n`;
}
out += '}\n';
if (wide) out += `@media (min-width: 64rem) {\n  :root {\n${wide}  }\n}\n`;
writeFileSync('src/styles/fluid.css', out);
console.log(out);
