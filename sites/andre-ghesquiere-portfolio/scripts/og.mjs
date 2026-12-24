// Image OG composée (1200 × 630) avec les polices du site. À lancer depuis la racine du dépôt.
import { writeFileSync, rmSync } from 'node:fs';
import { launch } from '../../../.claude/skills/awwwards/scripts/browser.mjs';
const pub = new URL('../public/', import.meta.url).pathname;
const tmp = `${pub}_og.html`;
writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:I;src:url(fonts/instrument-serif-400-normal.woff2)}@font-face{font-family:P;src:url(fonts/public-sans-400-normal.woff2)}
body{margin:0;width:1200px;height:630px;background:#57392c;color:#efe6dd;font-family:P;display:flex;flex-direction:column;justify-content:space-between;padding:56px 70px;box-sizing:border-box}
h1{font:400 58px/1.1 I;margin:0;border-bottom:1px solid #efe6dd66;padding-bottom:20px}.m{font:400 120px/.95 I;text-transform:uppercase}p{margin:0;font-size:28px}</style>
<h1>Julie André et Blaise Ghesquiere, avocats à Namur</h1><div class="m">Respect<br>Écoute<br>Transparence</div><p>Chaussée de Dinant 343 boîte 4, 5000 Namur · 081 313 913</p>`);
const b = await launch();
const page = await b.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`file://${tmp}`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${pub}og.jpg`, type: 'jpeg', quality: 85 });
await b.close();
rmSync(tmp);
console.log('og.jpg');
