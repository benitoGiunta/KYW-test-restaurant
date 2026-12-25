// Capture ciblée du premier écran d'une page (passe défauts communs) : node scripts/eg-capture.mjs <url> <sortie.png> <largeur> <hauteur>
import { chromium } from 'playwright';
const [url, sortie, l = '1440', h = '900'] = process.argv.slice(2);
const nav = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await nav.newPage({ viewport: { width: +l, height: +h } });
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(4500);
await page.screenshot({ path: sortie });
await nav.close();
console.log('ok', sortie);
