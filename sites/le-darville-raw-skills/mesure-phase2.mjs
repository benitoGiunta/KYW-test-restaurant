import { chromium } from '/home/user/KYW-test-restaurant/node_modules/playwright/index.mjs';
const B = 'http://localhost:4391/le-darville/raw-skills/';
const pages = ['', 'carte/', 'maison/', 'infos/', '404.html'];
const b = await chromium.launch({ executablePath: process.env.PWC || undefined });
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  for (const u of pages) {
    await p.goto(B + u); await p.waitForTimeout(150);
    const r = await p.evaluate(() => {
      const box = (el) => el && el.getBoundingClientRect();
      const e = box(document.querySelector('.entete'));
      const h1 = box(document.querySelector('main h1'));
      const cta = box(document.querySelector('main .bouton--plein'));
      const nav = document.querySelector('.carte-nav');
      const over = document.documentElement.scrollWidth - innerWidth;
      return { ent: Math.round(e.height), h1: h1 && [Math.round(h1.top), Math.round(h1.bottom), getComputedStyle(document.querySelector('main h1')).fontSize], cta: cta && Math.round(cta.bottom), navTop: nav && getComputedStyle(nav).top, over };
    });
    console.log(w, u || 'accueil', JSON.stringify(r));
  }
  if (w === 390) { // carte : la nav collante sous l'en-tête après défilement
    await p.goto(B + 'carte/'); await p.evaluate(() => scrollTo(0, 2500)); await p.waitForTimeout(300);
    console.log('carte-nav après défilement', await p.evaluate(() => [Math.round(document.querySelector('.entete').getBoundingClientRect().bottom), Math.round(document.querySelector('.carte-nav').getBoundingClientRect().top), document.querySelector('.carte-nav [aria-current]')?.textContent]));
  }
  if (w === 1440) {
    await p.goto(B + 'carte/'); await p.evaluate(() => scrollTo(0, 2500)); await p.waitForTimeout(300);
    console.log('carte-nav 1440', await p.evaluate(() => [Math.round(document.querySelector('.entete').getBoundingClientRect().bottom), Math.round(document.querySelector('.carte-nav').getBoundingClientRect().top), document.querySelector('.carte-nav [aria-current]')?.textContent]));
  }
  console.log('erreurs', errs.length, errs.slice(0, 3).join(' | '));
  await ctx.close();
}
// Survols (R10) : propriétés qui changent sur chaque lien du site (hors pied KYW)
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage(); let ko = 0, n = 0;
for (const u of pages.slice(0, 4)) {
  await p.goto(B + u); await p.waitForTimeout(1300);
  const liens = await p.$$('.entete a, main a, .pied a');
  for (const l of liens) {
    if (!(await l.isVisible())) continue;
    const props = ['background-size', 'color', 'translate', 'border-radius', 'background-color', 'letter-spacing', 'column-gap'];
    const lire = () => l.evaluate((el, ps) => { const c = getComputedStyle(el); return ps.map((x) => c.getPropertyValue(x)); }, props);
    await p.mouse.move(0, 0); await p.waitForTimeout(50); const av = await lire();
    await l.scrollIntoViewIfNeeded(); await l.hover({ force: true }); await p.waitForTimeout(450); const ap = await lire();
    const ch = props.filter((_, i) => av[i] !== ap[i]); n++;
    if (ch.length < 2) { ko++; console.log('survol faible', u, await l.evaluate((el) => el.className + ' ' + el.textContent.trim().slice(0, 30)), ch); }
  }
}
console.log('survols testés', n, 'faibles', ko);
// Transition de page : noms de view-transition
await p.goto(B); console.log('vt-name h1', await p.evaluate(() => getComputedStyle(document.querySelector('main h1')).viewTransitionName));
await b.close();
