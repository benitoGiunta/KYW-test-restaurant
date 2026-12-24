// Motion globale « Marée » : loader en marée montante (0,00 m → 2,40 m), rideau écume à crêtes de houle,
// nom du hero qui se pose (letter-spacing 0.3em → -0.02em), ajustement bord à bord du nom, houle et ligne de temps.
import { gsap } from 'gsap';
import { setLoaderFormat, setLoaderExit, setTransition, ease, onPage, onScroll, scrollState, prefersReducedMotion, isMobile } from '../engine';
import { registerHoules, houleD } from './houle';

export function setupMotion() {
  setLoaderFormat((p) => ((p / 100) * 2.4).toFixed(2).replace('.', ',') + ' m');
  setLoaderExit((root) =>
    gsap.timeline()
      .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -110, duration: 0.35, ease: ease.inOut, stagger: 0.05 })
      .to(root, { yPercent: -112, duration: 0.7, ease: ease.inOut }, '-=0.15'), // révision 1 : sortie ≈ 0,9 s
  );
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.9, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  // Crêtes statiques du loader et du rideau (elles ne sont pas pilotées par le scroll).
  document.querySelectorAll<SVGPathElement>('path[data-crete]').forEach((p) => p.setAttribute('d', houleD(10, 0)));

  niveauDeLaMeuse();

  onPage(({ intro }) => {
    const cleanups: (() => void)[] = [];
    cleanups.push(registerHoules(document));
    cleanups.push(fitNom());
    cleanups.push(heroIntro(intro));
    cleanups.push(ligneDeTemps());
    cleanups.push(planTrace());
    return () => cleanups.forEach((c) => c());
  });
}

/** Nom bord à bord : chaque ligne [data-fit] prend la largeur de son conteneur (police chargée, puis au resize). */
function fitNom() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-fit]')];
  // Phase 2 : en reduced motion la mesure JS donnait des tailles instables (105 à 196 px sur le même nom) ; on garde la taille CSS (13,6 vw bureau, 24 / 30 vw mobile), déjà calée sur le fit.
  if (!els.length || prefersReducedMotion()) return () => {};
  const fit = () => {
    for (const el of els) {
      if (!el.offsetParent || getComputedStyle(el).display === 'inline') continue; // ligne masquée ou mot en ligne (mobile / desktop)
      // Révision 1 (F0-1) : un parent `display: contents` (mobile) a une clientWidth de 0 ; on mesure le premier ancêtre réel.
      let parent = el.parentElement;
      while (parent && getComputedStyle(parent).display === 'contents') parent = parent.parentElement;
      const box = parent?.clientWidth || 0;
      if (!box) { el.style.fontSize = ''; continue; } // pas de boîte mesurable : on garde la taille CSS
      el.style.fontSize = '100px';
      el.style.width = 'max-content';
      const w = el.offsetWidth || 1; // offsetWidth : insensible aux transforms (scale du rideau, parallaxe) qui faussaient la mesure
      el.style.width = '';
      const plafond = innerWidth * (isMobile() ? 0.3 : 0.2); // un mot court ne dépasse pas 30 vw en mobile
      el.style.fontSize = `${Math.min(plafond, Math.floor((100 * box * 0.985) / w * 100) / 100)}px`;
    }
  };
  document.fonts.ready.then(fit);
  // Phase 2 : sans loader (reduced motion, retour de navigation) la mesure partait avec la police de repli, plus large (nom 40 % trop petit) : on re-mesure à chaque police chargée et au load.
  document.fonts.addEventListener('loadingdone', fit);
  if (document.readyState !== 'complete') addEventListener('load', fit, { once: true });
  fit();
  const t1 = setTimeout(fit, 350), t2 = setTimeout(fit, 1400); // filet : police servie du cache après la première mesure
  addEventListener('resize', fit);
  return () => { clearTimeout(t1); clearTimeout(t2); removeEventListener('resize', fit); document.fonts.removeEventListener('loadingdone', fit); };
}

/** Intro du hero : la houle monte et révèle la photo, le nom se pose, mots-univers et CTA en fondu décalé. */
function heroIntro(intro: gsap.core.Timeline) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  // Révision 1 (F1-7) : en mobile, pas d'intro : photo, nom et mots-univers sont peints au premier rendu, sans JS.
  if (!hero || prefersReducedMotion() || isMobile()) return () => {};
  const media = hero.querySelector('[data-hero-media]');
  const nom = hero.querySelectorAll('[data-fit]');
  const apres = hero.querySelectorAll('[data-hero-apres]');
  const titre = hero.querySelectorAll('.hero__bas .wrap > *');
  const tl = gsap.timeline({ paused: true });
  // La photo reste peinte sous le rideau (élément LCP) : elle se pose par un léger dézoom au lieu d'une découpe.
  if (media) tl.fromTo(media, { scale: 1.08 }, { scale: 1, duration: 1.6, ease: ease.out }, 0);
  if (nom.length) tl.fromTo(nom, { y: '0.18em', autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.5, ease: ease.out, stagger: 0.08 }, 0.35); // transform seulement : letter-spacing décalait la mise en page (CLS 0,11)
  else if (titre.length) tl.fromTo(titre, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: ease.out, stagger: 0.12 }, 0.5);
  if (apres.length) tl.fromTo(apres, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: ease.out, stagger: 0.1 }, 0.9);
  intro.add(() => tl.play(), 0);
  return () => { tl.kill(); };
}

/** Jours fériés légaux belges (dates fixes et mobiles, calculées depuis Pâques). */
function estFerie(d: Date) {
  const y = d.getFullYear();
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  const paques = new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  const cle = (x: Date) => `${x.getDate()}/${x.getMonth() + 1}`;
  const mobiles = [1, 39, 50].map((j) => cle(new Date(y, paques.getMonth(), paques.getDate() + j)));
  return ['1/1', '1/5', '21/7', '15/8', '1/11', '11/11', '25/12', ...mobiles].includes(cle(d));
}

/** Ligne de temps des services : curseur « maintenant » et badge ouvert / prochain service (heure de Bruxelles). */
function ligneDeTemps() {
  const root = document.querySelector<HTMLElement>('[data-maree]');
  if (!root) return () => {};
  const jours = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const services = JSON.parse(root.dataset.maree || '[]') as { jour: string; debut: string; fin: string; nom: string }[];
  const badge = root.querySelector<HTMLElement>('[data-maree-badge]');
  const min = (h: string) => parseInt(h.slice(0, 2)) * 60 + parseInt(h.slice(3));
  const update = () => {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Brussels' }));
    const jour = jours[now.getDay()];
    const m = now.getHours() * 60 + now.getMinutes();
    const pct = Math.max(0, Math.min(100, ((m - 8 * 60) / (15 * 60)) * 100));
    root.style.setProperty('--maintenant', pct.toFixed(2) + '%');
    root.classList.toggle('is-tard', pct > 80); // libellé « Maintenant » à gauche du curseur en soirée
    root.querySelectorAll<HTMLElement>('[data-jour]').forEach((r) => r.classList.toggle('is-aujourdhui', r.dataset.jour === jour));
    // Un jour férié suit l'horaire du dimanche (cuisine en continu).
    const duJour = (d: Date) => services.filter((s) => s.jour === (estFerie(d) ? 'dimanche' : jours[d.getDay()]));
    const ferie = estFerie(now);
    if (ferie) {
      const segs = root.querySelectorAll<HTMLElement>(`[data-jour="${jour}"] .maree__seg`);
      const s = duJour(now)[0];
      segs.forEach((el, i) => { el.hidden = i > 0; });
      if (s && segs[0]) {
        const pos = (t: string) => ((min(t) - 8 * 60) / (15 * 60)) * 100;
        segs[0].style.left = `${pos(s.debut)}%`;
        segs[0].style.width = `${pos(s.fin) - pos(s.debut)}%`;
        segs[0].setAttribute('aria-label', `Jour férié, service continu de ${s.debut} à ${s.fin}`);
        const tip = segs[0].querySelector('.tip');
        if (tip) tip.textContent = `Jour férié ${s.debut.replace(':', 'h')} à ${s.fin.replace(':', 'h')}`;
      }
    }
    const encours = duJour(now).find((s) => m >= min(s.debut) && m < min(s.fin));
    if (badge) {
      if (encours) badge.textContent = `${ferie ? 'Jour férié. ' : ''}Ouvert, service ${encours.nom === 'continu' ? 'continu' : 'du ' + encours.nom} jusqu'à ${encours.fin.replace(':', 'h')}`;
      else {
        let prochain: typeof services[number] | undefined;
        let dans = '';
        for (let i = 0; i < 7 && !prochain; i++) {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
          const j = jours[d.getDay()];
          prochain = duJour(d).find((s) => i > 0 || m < min(s.debut));
          if (prochain) dans = i === 0 ? (prochain.nom === 'continu' ? 'continu' : 'ce ' + prochain.nom) : i === 1 ? 'demain' : j;
        }
        badge.textContent = prochain ? `Cuisine fermée, prochain service ${dans} à ${prochain.debut.replace(':', 'h')}` : 'Cuisine fermée';
      }
      badge.classList.toggle('is-ouvert', !!encours);
    }
  };
  update();
  const id = setInterval(update, 60000);
  return () => clearInterval(id);
}

/** Plan au trait : les tracés se dessinent au scroll (stroke-dashoffset) ; pastilles qui ouvrent leur légende. */
function planTrace() {
  const plan = document.querySelector<HTMLElement>('[data-plan]');
  if (!plan) return () => {};
  const traits = plan.querySelectorAll<SVGPathElement>('path[data-trait]');
  const cleanups: (() => void)[] = [];
  if (!prefersReducedMotion()) {
    traits.forEach((p, i) => {
      const l = p.getTotalLength();
      gsap.set(p, { strokeDasharray: l, strokeDashoffset: l });
      gsap.to(p, { strokeDashoffset: 0, duration: 1.6, delay: i * 0.12, ease: ease.out, scrollTrigger: { trigger: plan, start: 'top 75%', once: true } });
    });
    const pastilles = plan.querySelectorAll('[data-pastille]');
    gsap.from(pastilles, { scale: 0, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.1, delay: 1.2, ease: ease.out, scrollTrigger: { trigger: plan, start: 'top 75%', once: true } });
  }
  const boutons = [...plan.querySelectorAll<HTMLButtonElement>('button[data-pastille]')];
  const ouvrir = (n: string | null) => {
    boutons.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.pastille === n)));
    plan.querySelectorAll<HTMLElement>('[data-legende]').forEach((l) => l.classList.toggle('is-active', l.dataset.legende === n));
  };
  boutons.forEach((b) => {
    const h = () => ouvrir(b.getAttribute('aria-expanded') === 'true' ? null : b.dataset.pastille!);
    b.addEventListener('click', h);
    cleanups.push(() => b.removeEventListener('click', h));
  });
  ouvrir('1');
  return () => cleanups.forEach((c) => c());
}

/** Signature : le niveau de la Meuse monte de 0,00 m à 2,40 m avec la lecture (même échelle que le loader). Un seul abonnement, jauge persistante. */
function niveauDeLaMeuse() {
  const root = document.getElementById('niveau');
  if (!root) return;
  const val = root.querySelector<HTMLElement>('[data-niveau-val]');
  const maj = (p: number) => {
    const q = Math.max(0, Math.min(1, p || 0));
    root.style.setProperty('--niveau', q.toFixed(4));
    if (val) val.textContent = (q * 2.4).toFixed(2).replace('.', ',') + ' m';
  };
  onScroll((s) => maj(s.progress));
  maj(scrollState().progress);
  addEventListener('astro:page-load', () => maj(scrollState().progress));
}
