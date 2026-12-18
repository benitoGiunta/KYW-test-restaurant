// Motion globale de L'Eau Vive : tourne une fois sur le client, avant la première page.
// Pas de loader ni de WebGL (DESIGN.md « Théâtre ») : le premier cadre est le mot lui-même.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startRide, pointDeContact } from './ride';
import { menuMobile } from './menu';

// Transition « goutte » : le chemin de table rouge s'ouvre en cercle depuis le point touché,
// trois anneaux couleur nappe suivent son bord ; à l'arrivée, l'eau se referme au centre (≤ 1 s par sens).
const cercles = (c: HTMLElement) => [...c.querySelectorAll<SVGCircleElement>('.curtain__c')];
let fin = { x: 0, y: 0, r: 0 };

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const { x, y } = pointDeContact();
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      fin = { x, y, r };
      const tl = gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(c.querySelector('.curtain__panel'),
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${r}px at ${x}px ${y}px)`, duration: 0.8, ease: ease.inOut }, 0);
      cercles(c).forEach((el, i) => {
        el.setAttribute('cx', String(x));
        el.setAttribute('cy', String(y));
        tl.fromTo(el, { attr: { r: 0 }, opacity: 0.55 - i * 0.12 },
          { attr: { r: r * (0.86 - i * 0.16) }, duration: 0.8, ease: ease.inOut }, 0.04 * i);
      });
      return tl;
    },
    enter: (c) => {
      const cx = innerWidth / 2;
      const cy = innerHeight / 2;
      const tl = gsap.timeline()
        .fromTo(c.querySelector('.curtain__panel'),
          { clipPath: `circle(${fin.r}px at ${fin.x}px ${fin.y}px)` },
          { clipPath: `circle(0px at ${cx}px ${cy}px)`, duration: 0.85, ease: ease.inOut }, 0)
        .to(cercles(c), { opacity: 0, duration: 0.35, ease: ease.soft }, 0)
        .set(c, { autoAlpha: 0 });
      return tl;
    },
  });

  startRide();
  menuMobile();
}
