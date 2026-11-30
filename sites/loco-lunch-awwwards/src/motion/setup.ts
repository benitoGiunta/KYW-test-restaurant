// Mouvement global de Loco. Phase 1 : transition de page minimale (le rideau passe en bloc) et menu.
// Phase 2 : tuiles qui basculent, signature, survols.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initMenu } from './menu';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(p, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut });
    },
    enter: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline().to(p, { yPercent: -100, duration: 0.7, ease: ease.inOut }).set(c, { autoAlpha: 0 });
    },
  });
  initMenu();
}
