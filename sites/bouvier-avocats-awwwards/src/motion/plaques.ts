// Module pilote du concept « Trois plaques » (verbe : poser, à plat, sans rebond).
// Une variable, --pose (0 = plaque pas encore posée, 1 = posée), distribuée à tout ce qui porte le
// concept : la plaque « 40 » du hero (intro), les trois plaques du trajet (le filet des adresses les
// pose l'une après l'autre au défilement), la plaque géante du pied, le rideau de transition.
// Influence du pointeur : la plaque « 40 » suit le pointeur de quelques pixels (--px, --py).
// Repos : un reflet passe une fois sur l'émail de la plaque « 40 » quand le visiteur ne fait rien,
// puis tout s'arrête (moins de 5 s de mouvement, WCAG 2.2.2) ; il repart après l'interaction suivante.
// Une seule horloge (gsap.ticker via les tweens et ScrollTrigger) ; tout le code de page dans onPage().
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, isTouch, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const POSE = { duration: 0.9, ease: ease.out };

/** Plaque « 40 » du hero : posée à l'intro, suit le pointeur, reflet au repos. */
function heroPlaque(intro: gsap.core.Timeline) {
  const plaque = document.querySelector<HTMLElement>('.hero__numero');
  if (!plaque) return;
  gsap.set(plaque, { '--pose': 0, '--reflet': -0.4 });
  intro.to(plaque, { '--pose': 1, ...POSE, duration: 1.1 }, 0.25);
  const fin: (() => void)[] = [];
  if (!isTouch()) {
    const hero = plaque.closest<HTMLElement>('.hero')!;
    const px = gsap.quickTo(plaque, '--px', { duration: 0.8, ease: ease.soft });
    const py = gsap.quickTo(plaque, '--py', { duration: 0.8, ease: ease.soft });
    const bouge = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      px(((e.clientX - r.left) / r.width - 0.5) * 12);
      py(((e.clientY - r.top) / r.height - 0.5) * 8);
    };
    const sort = () => { px(0); py(0); };
    hero.addEventListener('pointermove', bouge);
    hero.addEventListener('pointerleave', sort);
    fin.push(() => { hero.removeEventListener('pointermove', bouge); hero.removeEventListener('pointerleave', sort); });
  }
  fin.push(startIdle(plaque));
  return () => fin.forEach((f) => f());
}

/** Repos : après 2,5 s sans interaction, un reflet traverse l'émail (1,8 s), une fois, puis immobilité.
 *  En pause hors écran ; repart à l'interaction suivante. Jamais de boucle. */
export function startIdle(plaque: HTMLElement) {
  let visible = true;
  let attente: gsap.core.Tween | null = null;
  let reflet: gsap.core.Tween | null = null;
  const arme = () => {
    attente?.kill();
    attente = gsap.delayedCall(2.5, () => {
      if (!visible) return;
      reflet?.kill();
      reflet = gsap.fromTo(plaque, { '--reflet': -0.4 }, { '--reflet': 1.4, duration: 1.8, ease: 'power1.inOut' });
    });
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (!visible) { attente?.kill(); reflet?.pause(); } else arme();
  });
  io.observe(plaque);
  const evts = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
  let derniere = 0;
  const reveil = () => { const t = performance.now(); if (t - derniere > 400) { derniere = t; arme(); } };
  evts.forEach((n) => addEventListener(n, reveil, { passive: true }));
  arme();
  return () => {
    io.disconnect();
    evts.forEach((n) => removeEventListener(n, reveil));
    attente?.kill(); reflet?.kill();
  };
}

/** Trajet : au bureau, le filet des adresses se trace au défilement et pose chaque plaque qu'il
 *  atteint ; au téléphone (plaques empilées), chaque plaque se pose en entrant dans l'écran. */
function trajet() {
  const liste = document.querySelector<HTMLElement>('.trajet__liste');
  if (!liste) return;
  const plaques = [...liste.querySelectorAll<HTMLElement>('.plaque')];
  const filet = liste.querySelector<HTMLElement>('.trajet__filet');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 48rem)', () => {
    gsap.set(plaques, { '--pose': 0 });
    const posees = plaques.map(() => false);
    gsap.fromTo(liste, { '--f': 0 }, {
      '--f': 1,
      ease: 'none',
      scrollTrigger: {
        trigger: liste, start: 'top 80%', end: 'bottom 55%', scrub: 0.6, invalidateOnRefresh: true,
        onUpdate: (st) => plaques.forEach((p, i) => {
          if (posees[i] || st.progress < i / plaques.length) return;
          posees[i] = true;
          gsap.to(p, { '--pose': 1, ...POSE });
        }),
      },
    });
    if (filet) gsap.set(filet, { opacity: 1 });
  });
  mm.add('(max-width: 47.99rem)', () => {
    plaques.forEach((p) => {
      gsap.set(p, { '--pose': 0 });
      ScrollTrigger.create({ trigger: p, start: 'top 85%', once: true, onEnter: () => gsap.to(p, { '--pose': 1, ...POSE }) });
    });
  });
  return () => mm.revert();
}

/** Plaque géante du pied : posée quand elle entre dans l'écran. */
function pied() {
  const p = document.querySelector<HTMLElement>('.pied .plaque--geante');
  if (!p) return;
  gsap.set(p, { '--pose': 0 });
  ScrollTrigger.create({ trigger: p, start: 'top 85%', once: true, onEnter: () => gsap.to(p, { '--pose': 1, ...POSE, duration: 1.1 }) });
}

/** Rideau : la plaque qui couvre l'écran porte le nom de la page d'arrivée. */
function nomDuRideau(e: Event) {
  const to = (e as Event & { to?: URL }).to;
  const nom = document.querySelector<HTMLElement>('.curtain__nom');
  if (!nom || !to) return;
  const lien = [...document.querySelectorAll<HTMLAnchorElement>('.tete__nav a, .menu nav a')].find((a) => new URL(a.href).pathname === to.pathname);
  nom.textContent = lien?.textContent?.trim() || 'Bouvier';
}

export function setupPlaques() {
  document.addEventListener('astro:before-preparation', nomDuRideau);
  if (prefersReducedMotion()) return;
  onPage(({ intro }) => {
    const fins = [heroPlaque(intro), trajet(), pied()];
    return () => fins.forEach((f) => f?.());
  });
}
