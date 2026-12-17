// Phase 1 : transition de page minimale (rideau tomate qui monte). Les anneaux (signature) arrivent en phase 2.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(p, { yPercent: 101 }, { yPercent: 0, duration: 0.6, ease: ease.inOut });
    },
    enter: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline().to(p, { yPercent: -101, duration: 0.7, ease: ease.inOut }, 0.05).set(c, { autoAlpha: 0 });
    },
  });
}
