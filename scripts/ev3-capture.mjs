// Captures ciblées entreprise-generale-v3 (correction collection) : une page par gabarit, pleine page rognée.
// Usage : node scripts/ev3-capture.mjs <port> <chemin, ex. realisations/combles-amenages/> <dossier> [largeur] [hauteur max] [dXX ...]
// Sert dist/ via scripts/serve-gabarit.sh <port>. Écrit <dossier>/dNN.png ; n'imprime qu'une ligne par gabarit.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const [port, chemin, dossier, l = '1366', hmax = '2600', ...ids] = process.argv.slice(2);
const liste = ids.length ? ids : Array.from({ length: 15 }, (_, i) => `d${String(i + 1).padStart(2, '0')}`);
mkdirSync(dossier, { recursive: true });
const nav = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await nav.newContext({ viewport: { width: +l, height: 900 }, reducedMotion: 'reduce' });
for (const d of liste) {
  const page = await ctx.newPage();
  const url = `http://127.0.0.1:${port}/gabarits/entreprise-generale-v3-${d}/${chemin}`;
  try {
    const r = await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((f) => setTimeout(f, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(700);
    const h = Math.min(+hmax, await page.evaluate(() => document.documentElement.scrollHeight));
    await page.screenshot({ path: `${dossier}/${d}.png`, clip: { x: 0, y: 0, width: +l, height: h }, fullPage: true });
    console.log(d, r?.status());
  } catch (e) { console.log(d, 'ERREUR', String(e).slice(0, 120)); }
  await page.close();
}
await nav.close();
