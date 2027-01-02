import { chromium } from '/home/user/KYW-test-restaurant/node_modules/playwright/index.mjs';
const B = 'http://localhost:4391/le-darville/raw-skills/';
const b = await chromium.launch({ executablePath: process.env.PWC || undefined });
for (const rm of ['no-preference', 'reduce']) {
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: rm })).newPage();
  await p.goto(B); await p.waitForTimeout(1400);
  // signature : la vague suit la souris
  const d0 = await p.getAttribute('.vague--scene path', 'd');
  await p.mouse.move(1200, 600); await p.waitForTimeout(700);
  const d1 = await p.getAttribute('.vague--scene path', 'd');
  await p.mouse.move(700, 300); await p.mouse.move(700, 880); await p.waitForTimeout(100);
  await p.click('.entete__nav a[href$="carte/"]'); await p.waitForLoadState('load'); await p.waitForTimeout(200);
  const vt = await p.evaluate(() => document.documentElement.classList.contains('vt'));
  await p.waitForTimeout(700);
  const shot = `/tmp/claude-0/s/651328949424/scratchpad/apres-vt-${rm}.png`;
  console.log(rm, 'vague change :', d0 !== d1, '· VT sur navigation :', vt);
  await p.context().close();
}
await b.close();
