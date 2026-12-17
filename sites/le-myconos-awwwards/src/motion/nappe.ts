// Module pilote du concept « la nappe dressée » (patterns.md § 1).
// Une variable : le vent de la ruelle. Il naît de l'horloge (repos), du pointeur (souffle vers la droite)
// et de la vitesse de défilement. Il gonfle les plis de serviette (--vent sur chaque .pli visible)
// et fait courir la bande des plats. Chaque nappe [data-nappe] se déplie du pli vers l'angle opposé
// à son entrée (intro pour le hero, défilement ailleurs). Mouvement réduit : rien ne bouge, tout est visible.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, scrollState, ease, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

const PLIE = 'polygon(0% 0%, 0% 0%, 0% 0%)';
const DEPLIE = 'polygon(0% 0%, 201% 0%, 0% 201%)'; // la diagonale x + y = 201 % couvre tout le rectangle

let vent = 0;
const plis = new Set<HTMLElement>();
const bandes = new Set<{ piste: HTMLElement; x: number; w: number }>();

function souffle(t: number) {
  // Deux houles lentes et une rafale, plus le pointeur : reste entre -1 et 1 environ.
  return Math.sin(t * 0.55) * 0.45 + Math.sin(t * 1.7 + 1.3) * 0.2 + idle.x * 0.7 + gsap.utils.clamp(-0.4, 0.4, scrollState().velocity / 60);
}

function tick(_time: number, deltaMs: number) {
  if (!plis.size && !bandes.size) return;
  vent = souffle(idle.t);
  const v = vent.toFixed(3);
  plis.forEach((el) => el.style.setProperty('--vent', v));
  const dt = Math.min(deltaMs, 50) / 1000;
  const vitesse = 34 + 16 * vent + Math.min(Math.abs(scrollState().velocity), 80) * 5; // px par seconde
  bandes.forEach((b) => {
    if (!b.w) return;
    b.x -= vitesse * dt;
    if (b.x <= -b.w) b.x += b.w;
    b.piste.style.translate = `${b.x.toFixed(1)}px 0`;
  });
}

function deplier(el: HTMLElement, vars: gsap.TweenVars = {}) {
  return gsap.fromTo(el, { clipPath: PLIE }, {
    clipPath: DEPLIE, duration: 1.3, ease: ease.out, ...vars,
    onStart: () => { el.style.willChange = 'clip-path'; },
    onComplete: () => { el.style.willChange = ''; el.style.clipPath = 'none'; },
  });
}

export function startNappe() {
  if (prefersReducedMotion()) return;
  startIdle();
  gsap.ticker.add(tick);
  onPage(({ intro }) => {
    const triggers: ScrollTrigger[] = [];
    document.querySelectorAll<HTMLElement>('[data-nappe]').forEach((el) => {
      if (el.dataset.nappe === 'intro') intro.add(deplier(el), 0.12);
      else deplier(el, { scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    document.querySelectorAll<HTMLElement>('.pli, .pli--droit').forEach((el) => {
      triggers.push(ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? plis.add(el) : plis.delete(el)) }));
    });
    document.querySelectorAll<HTMLElement>('[data-bande]').forEach((piste) => {
      const b = { piste, x: 0, w: 0 };
      const mesure = () => { b.w = (piste.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0; };
      mesure();
      triggers.push(ScrollTrigger.create({ trigger: piste, start: 'top bottom', end: 'bottom top', onRefresh: mesure, onToggle: (s) => (s.isActive ? bandes.add(b) : bandes.delete(b)) }));
    });
    return () => { triggers.forEach((t) => t.kill()); plis.clear(); bandes.clear(); };
  });
}
