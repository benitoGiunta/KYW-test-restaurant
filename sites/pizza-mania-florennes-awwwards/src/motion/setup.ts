// Motion globale de Pizza Mania « Quarante ». Appelé une fois par l'adaptateur Astro.
// Transition : le couvercle de la boîte se rabat (panneau noir du four qui monte, puis se relève vers le haut),
// le tampon « 40 » imprimé dessus. Moins d'une seconde par sens.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle, startQuarante } from './quarante';
import { startMenu } from './menu';

export function setupMotion() {
  startIdle();
  startQuarante();
  startMenu();
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 101 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
      .fromTo(c.querySelector('.curtain__tampon'), { scale: 1.25, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, ease: ease.soft }, 0.42),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__tampon'), { autoAlpha: 0, duration: 0.2, ease: ease.soft }, 0)
      .to(c.querySelector('.curtain__panel'), { yPercent: -101, duration: 0.7, ease: ease.inOut }, 0.08)
      .set(c, { autoAlpha: 0 }),
  });
}
