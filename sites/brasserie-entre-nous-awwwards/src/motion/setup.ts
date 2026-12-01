// Mouvement global, appelé une fois par l'adaptateur (engine/astro.ts) : transition, pilote, menu.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startPencher } from './pencher';
import { startMenu } from './menu';

// Rideau « Entre nous » : deux battants partent des bords et se rejoignent sur l'axe (le nom se forme
// à la jonction), puis se rouvrent vers les bords sur la nouvelle page. 0,7 s puis 0,8 s.
export function setupMotion() {
  setTransition({
    leave: (c) => {
      const [g, d] = c.querySelectorAll<HTMLElement>('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(g, { xPercent: -100 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }, 0)
        .fromTo(d, { xPercent: 100 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const [g, d] = c.querySelectorAll<HTMLElement>('.curtain__panel');
      return gsap.timeline()
        .to(g, { xPercent: -100, duration: 0.8, ease: ease.inOut }, 0.05)
        .to(d, { xPercent: 100, duration: 0.8, ease: ease.inOut }, 0.05)
        .set(c, { autoAlpha: 0 });
    },
  });
  startPencher();
  startMenu();
}
