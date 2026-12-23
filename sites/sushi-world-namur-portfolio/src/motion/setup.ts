// Motion « Collage » : tout se colle. Loader (cases qui se collent), rideau latéral, intro du hero (cases + photo qui se
// pose), logo-étiquette qui absorbe le nom de la section courante (ScrollTrigger onToggle), stickers qui se collent au
// défilement, compteurs, badge rond qui tourne (seul idle), outils de la carte (recherche, rubrique courante), barre
// d'accès rapide mobile, menu mobile, formulaires de démo.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setLoaderFormat, setLoaderExit, setTransition, ease, onPage, prefersReducedMotion, isMobile } from '../engine';

gsap.registerPlugin(ScrollTrigger);
const COLLE = 'power3.out';

export function setupMotion() {
  const cases = [...document.querySelectorAll<HTMLElement>('#loader [data-loader-case]')];
  cases.forEach((c) => gsap.set(c, { autoAlpha: 0, scale: 1.15, rotate: -4 }));
  let posees = 0;
  setLoaderFormat((p) => {
    const n = Math.min(cases.length, Math.floor((p / 100) * cases.length) + (p >= 99 ? 1 : 0));
    while (posees < n) {
      gsap.to(cases[posees], { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.3, ease: COLLE });
      posees++;
    }
    return String(Math.round(p)).padStart(3, '0');
  });
  setLoaderExit((root) =>
    gsap.timeline()
      .to(root.querySelectorAll('[data-loader-out]'), { y: -16, autoAlpha: 0, duration: 0.25, ease: ease.inOut, stagger: 0.05 })
      .to(root, { xPercent: 100, duration: 0.55, ease: ease.inOut }, '-=0.1'),
  );
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c.querySelector('.curtain__panel'), { xPercent: -100 }, { xPercent: 0, duration: 0.55, ease: ease.inOut }),
    enter: (c) => gsap.timeline().to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.6, ease: ease.inOut }).set(c, { autoAlpha: 0 }),
  });

  onPage(({ intro }) => {
    const cleanups = [heroIntro(intro), logoSection(), derive(), colles(), comptes(), carteOutils(), barreMobile(), menuMobile(), formulaires()];
    return () => cleanups.forEach((c) => c());
  });
}

/** Hero : peint au premier rendu ; les cases du h1 se collent une à une, l'étiquette et les boutons suivent. */
function heroIntro(intro: gsap.core.Timeline) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || prefersReducedMotion()) return () => {};
  const cases = hero.querySelectorAll('[data-hero-case]');
  const apres = hero.querySelectorAll('[data-hero-apres]');
  // État de départ posé tout de suite (sous le loader ou le rideau) : pas de clignotement avant l'intro.
  gsap.set(cases, { scale: 1.15, rotate: -4, autoAlpha: 0 });
  gsap.set(apres, { y: 12, autoAlpha: 0 });
  const photo = hero.querySelector<HTMLElement>('.hero__photo img');
  const tl = gsap.timeline({ paused: true });
  let parallaxe: gsap.core.Tween | undefined;
  if (photo) {
    // La photo se pose : zoom qui se calme, puis dérive lente au défilement (échelle 1,1 : les bords ne se découvrent jamais).
    gsap.set(photo, { scale: 1.22 });
    tl.to(photo, { scale: 1.1, duration: 1.5, ease: ease.out }, 0);
    if (!isMobile()) parallaxe = gsap.to(photo, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }
  tl.to(cases, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.45, ease: COLLE, stagger: 0.14 }, 0);
  if (apres.length) tl.to(apres, { y: 0, autoAlpha: 1, duration: 0.5, ease: ease.out, stagger: 0.08 }, 0.5);
  intro.add(() => tl.play(), 0);
  return () => { tl.kill(); parallaxe?.scrollTrigger?.kill(); parallaxe?.kill(); gsap.set([cases, apres, photo].filter(Boolean) as gsap.TweenTarget[], { clearProps: 'all' }); };
}

/** Logo-étiquette : à chaque section `[data-activite]`, la quatrième case se colle avec le nom de l'activité. */
function logoSection() {
  const caseEl = document.querySelector<HTMLElement>('[data-logo-section]');
  const sections = [...document.querySelectorAll<HTMLElement>('[data-activite]')];
  if (!caseEl || !sections.length) return () => {};
  const reduit = prefersReducedMotion();
  let courant = '';
  const poser = (nom: string, couleur: string) => {
    if (nom === courant) return;
    courant = nom;
    caseEl.textContent = nom;
    caseEl.dataset.couleur = couleur;
    if (nom && !reduit) gsap.fromTo(caseEl, { scale: 1.15, rotate: -4, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.3, ease: COLLE, overwrite: true });
  };
  const triggers = sections.map((s) =>
    ScrollTrigger.create({
      trigger: s, start: 'top 45%', end: 'bottom 45%',
      onToggle: (self) => {
        if (self.isActive) poser(s.dataset.activite || '', s.dataset.couleur || 'postit');
        else if (courant === s.dataset.activite) {
          const autre = sections.find((o) => o !== s && (o as any)._st?.isActive);
          if (!autre) poser('', 'postit');
        }
      },
    }),
  );
  sections.forEach((s, i) => ((s as any)._st = triggers[i]));
  // État initial : la première section active, s'il y en a une (page d'activité ouverte à mi-hauteur).
  const active = sections.find((s, i) => triggers[i].isActive);
  if (active) poser(active.dataset.activite || '', active.dataset.couleur || 'postit');
  return () => { triggers.forEach((t) => t.kill()); poser('', 'postit'); };
}

/** Le badge rond (Rolls + Plateaux + Livraison + Namur) tourne avec le défilement : pas de boucle sans fin. */
function derive() {
  const texte = document.querySelector<SVGGElement>('[data-derive]');
  if (!texte || prefersReducedMotion()) return () => {};
  const tw = gsap.to(texte, { rotation: 120, svgOrigin: '100 100', ease: 'none', scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: true } });
  return () => { tw.scrollTrigger?.kill(); tw.kill(); gsap.set(texte, { clearProps: 'all' }); };
}

/** Stickers : se collent au défilement (scale 1,3 → 1, rotation qui se redresse), un par un. */
function colles() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-colle]')];
  if (!els.length || prefersReducedMotion()) return () => {};
  const triggers: ScrollTrigger[] = [];
  const tweens: gsap.core.Tween[] = [];
  els.forEach((el, i) => {
    const r = Number(gsap.getProperty(el, 'rotation')) || 0;
    gsap.set(el, { autoAlpha: 0 });
    triggers.push(ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => {
        el.style.transition = 'none';
        tweens.push(gsap.fromTo(el, { autoAlpha: 0, scale: 1.3, rotation: r - 10 }, { autoAlpha: 1, scale: 1, rotation: r, duration: 0.4, delay: (i % 4) * 0.12, ease: COLLE, clearProps: 'transform,opacity,visibility,transition' }));
      },
    }));
  });
  return () => { triggers.forEach((t) => t.kill()); tweens.forEach((t) => t.kill()); gsap.set(els, { clearProps: 'all' }); };
}

/** Compteurs de « La maison en chiffres » : de 0 à la valeur au premier passage (le HTML porte déjà la valeur finale). */
function comptes() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-compte]')];
  if (!els.length || prefersReducedMotion()) return () => {};
  const triggers: ScrollTrigger[] = [];
  const tweens: gsap.core.Tween[] = [];
  els.forEach((el) => {
    const fin = Number(el.dataset.compte);
    const o = { v: 0 };
    el.textContent = '0';
    triggers.push(ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => tweens.push(gsap.to(o, { v: fin, duration: 1.4, ease: ease.out, onUpdate: () => { el.textContent = String(Math.round(o.v)); }, onComplete: () => { el.textContent = String(fin); } })),
    }));
  });
  return () => { triggers.forEach((t) => t.kill()); tweens.forEach((t) => t.kill()); els.forEach((el) => { el.textContent = el.dataset.compte || ''; }); };
}

/** Carte : rubrique courante surlignée dans le rail collant, recherche instantanée (sans JS : la liste complète reste là). */
function carteOutils() {
  const nav = document.querySelector<HTMLElement>('[data-carte-nav]');
  if (!nav) return () => {};
  const liste = nav.querySelector<HTMLElement>('.carte-nav__liste')!;
  const liens = [...liste.querySelectorAll<HTMLAnchorElement>('a')];
  const cibles = liens.map((a) => document.getElementById(a.hash.slice(1)));
  const centrer = (a: HTMLElement) => { liste.scrollLeft = a.offsetLeft - (liste.clientWidth - a.clientWidth) / 2; };
  const poser = (i: number) => { liens.forEach((a, j) => (j === i ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'))); centrer(liens[i]); };
  const triggers = cibles.map((c, i) => c && ScrollTrigger.create({ trigger: c, start: 'top 45%', end: 'bottom 45%', onToggle: (self) => { if (self.isActive) poser(i); } }));

  const form = document.querySelector<HTMLFormElement>('[data-carte-recherche]');
  const vide = document.querySelector<HTMLElement>('[data-carte-vide]');
  let off = () => {};
  if (form && vide) {
    form.hidden = false;
    const input = form.querySelector('input')!;
    const etat = form.querySelector<HTMLElement>('.carte-recherche__etat')!;
    const norm = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const cats = [...document.querySelectorAll<HTMLElement>('[data-carte-cat]')].map((c) => ({ c, plats: [...c.querySelectorAll<HTMLElement>('[data-plat]')].map((l) => ({ l, t: norm(l.textContent || '') })) }));
    const filtrer = () => {
      const q = norm(input.value.trim());
      let n = 0;
      cats.forEach(({ c, plats }) => {
        let k = 0;
        plats.forEach(({ l, t }) => { const ok = !q || t.includes(q); l.hidden = !ok; if (ok) k++; });
        c.hidden = k === 0;
        n += k;
      });
      vide.hidden = n > 0 || !q;
      etat.textContent = q ? `${n} plat${n > 1 ? 's' : ''}` : '';
      ScrollTrigger.refresh();
    };
    const submit = (e: Event) => e.preventDefault();
    const effacer = () => { input.value = ''; filtrer(); input.focus(); };
    const btn = vide.querySelector('[data-carte-effacer]')!;
    input.addEventListener('input', filtrer);
    form.addEventListener('submit', submit);
    btn.addEventListener('click', effacer);
    off = () => { input.removeEventListener('input', filtrer); form.removeEventListener('submit', submit); btn.removeEventListener('click', effacer); input.value = ''; filtrer(); form.hidden = true; };
  }
  return () => { triggers.forEach((t) => t && t.kill()); off(); };
}

/** Barre d'accès rapide (mobile) : visible après le haut de page, retirée dès que le pied de page apparaît. */
function barreMobile() {
  const barre = document.querySelector<HTMLElement>('[data-barre]');
  const pied = document.querySelector<HTMLElement>('.footer');
  if (!barre || !pied) return () => {};
  let haut = true, bas = false;
  const maj = () => barre.classList.toggle('is-visible', !haut && !bas);
  const scroll = () => { haut = window.scrollY < 320; maj(); };
  const io = new IntersectionObserver(([e]) => { bas = e.isIntersecting; maj(); });
  io.observe(pied);
  addEventListener('scroll', scroll, { passive: true });
  scroll();
  return () => { io.disconnect(); removeEventListener('scroll', scroll); barre.classList.remove('is-visible'); };
}

/** Menu mobile : overlay plein écran, focus piégé, fermeture par Escape. */
function menuMobile() {
  const ouvrir = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
  const overlay = document.querySelector<HTMLElement>('[data-menu]');
  if (!ouvrir || !overlay) return () => {};
  const fermerBtn = overlay.querySelector<HTMLButtonElement>('[data-menu-fermer]')!;
  const focusables = () => [...overlay.querySelectorAll<HTMLElement>('a, button')];
  const open = () => { overlay.hidden = false; overlay.dataset.open = ''; document.documentElement.dataset.menuOpen = ''; ouvrir.setAttribute('aria-expanded', 'true'); fermerBtn.focus(); };
  const close = () => { delete overlay.dataset.open; overlay.hidden = true; delete document.documentElement.dataset.menuOpen; ouvrir.setAttribute('aria-expanded', 'false'); ouvrir.focus(); };
  const key = (e: KeyboardEvent) => {
    if (overlay.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  ouvrir.addEventListener('click', open);
  fermerBtn.addEventListener('click', close);
  document.addEventListener('keydown', key);
  return () => { ouvrir.removeEventListener('click', open); fermerBtn.removeEventListener('click', close); document.removeEventListener('keydown', key); if (!overlay.hidden) close(); };
}

/** Formulaires de démonstration : aucun envoi ; réservation → outil réel, privatisation → message de démo. */
function formulaires() {
  const forms = [...document.querySelectorAll<HTMLFormElement>('form[data-demo]')];
  if (!forms.length) return () => {};
  const hs = forms.map((form) => {
    const h = (e: SubmitEvent) => {
      e.preventDefault();
      if (form.dataset.demo === 'reservation') window.open(form.action, '_blank', 'noopener');
      else form.dataset.envoye = '';
    };
    form.addEventListener('submit', h);
    return () => form.removeEventListener('submit', h);
  });
  return () => hs.forEach((h) => h());
}
