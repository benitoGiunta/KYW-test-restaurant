// Signature d08 « Rack de besoins », sur chaque page qui porte un [data-rack] :
// 1. insertion : chaque module glisse depuis la droite (power3.inOut, 0,52 s), recule de 4 px et se cale (le cran),
//    décalage 0,14 s ; jouée avec l'intro de la page (après la transition) ;
// 2. accueil : chaque [data-panel] part de la forme du module (colonne du rack) et s'ouvre en plein écran au défilement ;
// 3. menu mobile (Échap, clic dehors, clic sur un lien) et repli du bouton devis fixe tant que l'ouverture est visible.
// GSAP n'anime que des variables CSS (--in, --cran, --plein) : voir styles/signature.css. Reduced motion : rien ne bouge.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

const GLISSE = 0.52;
const DECALAGE = 0.14;

function cran(tl: gsap.core.Timeline, m: HTMLElement, t: number) {
  tl.fromTo(m, { '--in': 0 }, { '--in': 1, duration: GLISSE, ease: 'power3.inOut' }, t)
    .fromTo(m, { '--cran': '0px' }, { '--cran': '4px', duration: 0.07, ease: 'power2.out', immediateRender: false }, t + GLISSE)
    .to(m, { '--cran': '0px', duration: 0.11, ease: 'power2.in' }, t + GLISSE + 0.07);
}

// Les modules visibles au premier écran entrent avec l'intro ; les autres (rack long, 390 px) à leur arrivée à l'écran.
function insertion(rack: HTMLElement, intro: gsap.core.Timeline) {
  const mods = [...rack.querySelectorAll<HTMLElement>('[data-module]')];
  const limite = innerHeight * 0.92;
  const vus = mods.filter((m) => m.getBoundingClientRect().top < limite);
  const tl = gsap.timeline();
  vus.forEach((m, i) => cran(tl, m, 0.1 + i * DECALAGE));
  intro.add(tl, 0);
  mods.filter((m) => !vus.includes(m)).forEach((m) => {
    const t = gsap.timeline({ paused: true });
    cran(t, m, 0);
    ScrollTrigger.create({ trigger: m, start: 'top 92%', once: true, onEnter: () => t.play() });
  });
}

function panneaux() {
  document.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => {
    gsap.fromTo(p, { '--plein': 0 }, {
      '--plein': 1, ease: 'none',
      scrollTrigger: { trigger: p, start: 'top bottom', end: 'top 12%', scrub: 0.5 },
    });
  });
}

function menu() {
  const d = document.querySelector<HTMLDetailsElement>('details.menu');
  if (!d) return () => {};
  const fermer = (focus = false) => {
    if (!d.open) return;
    d.open = false;
    if (focus) d.querySelector('summary')?.focus();
  };
  const touche = (e: KeyboardEvent) => { if (e.key === 'Escape') fermer(true); };
  const dehors = (e: PointerEvent) => { if (!d.contains(e.target as Node)) fermer(); };
  const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(); };
  document.addEventListener('keydown', touche);
  document.addEventListener('pointerdown', dehors);
  d.addEventListener('click', lien);
  return () => {
    document.removeEventListener('keydown', touche);
    document.removeEventListener('pointerdown', dehors);
    d.removeEventListener('click', lien);
  };
}

function repliDevis() {
  const ouv = document.querySelector('.ouverture');
  const html = document.documentElement;
  if (!ouv || !('IntersectionObserver' in window)) { html.classList.remove('devis-repli'); return () => {}; }
  const io = new IntersectionObserver(([e]) => html.classList.toggle('devis-repli', e.isIntersecting), { rootMargin: '0px 0px -40% 0px' });
  io.observe(ouv);
  return () => { io.disconnect(); html.classList.remove('devis-repli'); };
}

export function initRack() {
  onPage(({ intro }) => {
    const finMenu = menu();
    const finDevis = repliDevis();
    if (!prefersReducedMotion()) {
      document.querySelectorAll<HTMLElement>('[data-rack]').forEach((r) => insertion(r, intro));
      panneaux();
    }
    return () => { finMenu(); finDevis(); };
  });
}
