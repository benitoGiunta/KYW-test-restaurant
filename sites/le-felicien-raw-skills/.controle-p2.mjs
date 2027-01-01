// Contrôle phase 2 (raw-skills, le-felicien) : n'imprime que des totaux et des écarts.
import { launch } from '/home/user/KYW-test-restaurant/.claude/skills/awwwards/scripts/browser.mjs';
const B = 'http://127.0.0.1:4871/le-felicien/raw-skills/';
const pages = ['', 'carte/', 'maison/', 'infos/', '404.html'];
const out = process.argv[2] || '/tmp/claude-0/s/067170611999/scratchpad/felrs';
const browser = await launch();
const ecarts = [];

// 1. Survols : au moins 2 propriétés changent sur chaque lien (hors pied KYW)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  let total = 0, faibles = 0;
  for (const u of pages) {
    await p.goto(B + u, { waitUntil: 'networkidle' });
    const n = await p.$$eval('a:not(.evitement)', (as) => as.filter((a) => !a.closest('.kyw-footer, [class*="kyw"]')).length);
    for (let i = 0; i < n; i++) {
      const a = (await p.$$('a:not(.evitement)')).filter(Boolean)[i];
      const info = await a.evaluate((el) => {
        if (el.closest('.kyw-footer, [class*="kyw"]')) return null;
        const r = el.getBoundingClientRect(); if (!r.width) return null;
        el.scrollIntoView({ block: 'center' });
        const props = ['color', 'backgroundColor', 'borderRadius', 'letterSpacing', 'textUnderlineOffset', 'opacity', 'transform', 'borderBottomColor', 'gap', 'rotate', 'translate'];
        const s = getComputedStyle(el); return { txt: el.textContent.trim().slice(0, 30), avant: Object.fromEntries(props.map((k) => [k, s[k]])) };
      });
      if (!info) continue;
      total++;
      await a.hover({ force: true }); await p.waitForTimeout(450);
      const apres = await a.evaluate((el) => { const s = getComputedStyle(el); return s; }).catch(() => null);
      const diff = await a.evaluate((el, avant) => { const s = getComputedStyle(el); return Object.keys(avant).filter((k) => s[k] !== avant[k]); }, info.avant);
      if (diff.length < 2) { faibles++; ecarts.push(`survol ${u || '/'} « ${info.txt} » : ${diff.join(',') || 'rien'}`); }
      await p.mouse.move(0, 0);
    }
  }
  console.log(`survols : ${total - faibles}/${total} liens à 2 propriétés ou plus`);
  await ctx.close();
}

// 2. R17 + R22 : mobile 390×844 premier écran, débordements 390/768/1280
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  for (const u of pages) {
    await p.goto(B + u, { waitUntil: 'networkidle' });
    const m = await p.evaluate(() => {
      const h1 = document.querySelector('h1').getBoundingClientRect();
      const logo = document.querySelector('.entete__logo img').getBoundingClientRect();
      const cta = [...document.querySelectorAll('.bouton')].map((b) => b.getBoundingClientRect()).filter((r) => r.width);
      const img = [...document.querySelectorAll('main img')].map((i) => i.getBoundingClientRect()).find((r) => r.width > 100);
      return { h1bas: Math.round(h1.bottom), logo: logo.bottom < 844, cta: cta.some((r) => r.bottom <= 844), img: img ? Math.round(img.top) : null, entete: Math.round(document.querySelector('.entete').offsetHeight) };
    });
    const ok = m.h1bas <= 844 && m.logo && m.cta && m.img !== null && m.img < 844;
    console.log(`R17 ${u || '/'} : h1 bas ${m.h1bas}, image haut ${m.img}, cta ${m.cta}, entête ${m.entete}px ${ok ? 'OK' : 'ÉCART'}`);
    if (u === '') await p.screenshot({ path: `${out}-mobile-accueil.png` });
  }
  for (const w of [390, 768, 1280]) {
    await p.setViewportSize({ width: w, height: 900 });
    for (const u of pages) {
      await p.goto(B + u, { waitUntil: 'networkidle' });
      const d = await p.evaluate(() => {
        const W = document.documentElement.clientWidth;
        const sw = document.documentElement.scrollWidth;
        const hors = [...document.querySelectorAll('main *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > W + 1 || r.left < -1) && !e.closest('.index ul, .scene, [aria-hidden]'); }).slice(0, 3).map((e) => e.className || e.tagName);
        return { sw, W, hors };
      });
      if (d.sw > d.W || d.hors.length) ecarts.push(`débordement ${w} ${u || '/'} : scrollWidth ${d.sw}/${d.W} ${d.hors.join(' | ')}`);
    }
  }
  // carte mobile : hauteur à l'ouverture, filtre
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto(B + 'carte/', { waitUntil: 'networkidle' });
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  console.log(`carte mobile : hauteur ${h}px ${h < 6000 ? 'OK' : 'ÉCART (> 6000)'}`);
  await ctx.close();
}

// 3. Carte : filtre et signature (bureau, mouvement permis)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const erreurs = []; p.on('pageerror', (e) => erreurs.push(e.message)); p.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()));
  await p.goto(B + 'carte/', { waitUntil: 'networkidle' });
  await p.click('button[data-f="bar"]'); await p.waitForTimeout(700);
  const f = await p.evaluate(() => ({ visibles: [...document.querySelectorAll('.rubrique')].filter((r) => !r.hidden).length, etat: document.querySelector('[data-filtre-etat]').textContent, lu: document.querySelector('.index a.est-lu')?.textContent }));
  console.log(`filtre bar : ${f.visibles} rubriques, « ${f.etat} », lue : ${f.lu}`);
  await p.click('button[data-f="tout"]');
  await p.evaluate(() => document.getElementById(document.querySelectorAll('.rubrique')[3].id).scrollIntoView()); await p.waitForTimeout(900);
  console.log(`signature après défilement : lue = ${await p.evaluate(() => document.querySelector('.index a.est-lu')?.textContent)}`);
  await p.screenshot({ path: `${out}-carte-index.png`, clip: { x: 0, y: 0, width: 1440, height: 900 } });
  // transition de page : clic sur « La maison » puis images à 150 et 350 ms
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
  await p.click('.entete__nav a[href$="maison/"]');
  await p.waitForTimeout(150); await p.screenshot({ path: `${out}-vt-150.png` });
  await p.waitForTimeout(200); await p.screenshot({ path: `${out}-vt-350.png` });
  await p.waitForTimeout(800);
  console.log(`après transition : ${p.url().replace(B, '/')}, classe html « ${await p.evaluate(() => document.documentElement.className)} », erreurs console ${erreurs.length} ${erreurs.slice(0, 2).join(' | ')}`);
  await p.goto(B, { waitUntil: 'networkidle' }); await p.waitForTimeout(1600);
  await p.screenshot({ path: `${out}-accueil-1440.png` });
  const cadres = await p.evaluate(() => [...document.querySelectorAll('.cadre')].map((c) => c.classList.contains('est-vu')).join(''));
  console.log(`cadres vus en haut d'accueil : ${cadres}`);
  await ctx.close();
}
console.log(`écarts : ${ecarts.length}`); ecarts.slice(0, 25).forEach((e) => console.log(' - ' + e));
await browser.close();
