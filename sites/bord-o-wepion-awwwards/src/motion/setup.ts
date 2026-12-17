// Motion globale du Bord’O, appelée une fois par l'adaptateur (engine/astro.ts).
// Phase 1 : transition « iris », l'eau sombre s'ouvre en un rond depuis le centre (le O), 0,7 s à l'aller, 0,8 s au retour.
// Les gestes du concept (liseré qui se trace, hovers) arrivent en phase 2.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.7, ease: ease.inOut })
        .set(panel, { clipPath: 'none' });
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline({ delay: 0.05 })
        .fromTo(panel, { clipPath: 'circle(75% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)', duration: 0.8, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(panel, { clipPath: 'none' });
    },
  });
}
