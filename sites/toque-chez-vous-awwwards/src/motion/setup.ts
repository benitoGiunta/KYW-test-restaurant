// Mouvement global. Pas de loader (Concept Card : le site s'ouvre sur la veste, pas sur un compteur).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startLisere } from './lisere';
import { startMenu } from './menu';

// Transition : un fil rose traverse l'écran de gauche à droite et tire le noir de la veste derrière lui.
const D = 0.75;
const parts = (c: HTMLElement) => [c.querySelector('.curtain__panel'), c.querySelector('.curtain__fil')] as const;

export function setupMotion() {
  startIdle();
  startLisere();
  startMenu();
  setTransition({
    leave: (c) => {
      const [panel, fil] = parts(c);
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: D, ease: ease.inOut }, 0)
        .fromTo(fil, { x: 0 }, { x: () => innerWidth, duration: D, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const [panel, fil] = parts(c);
      return gsap.timeline()
        .fromTo(panel, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 100%)', duration: D + 0.1, ease: ease.inOut }, 0)
        .fromTo(fil, { x: 0 }, { x: () => innerWidth, duration: D + 0.1, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
}
