// Motion globale de « La coupe ». Appelé une fois par l'adaptateur (start(setupMotion)).
// Transition de page : le rideau bordeaux se hisse depuis le bas comme le monte-plats (0,8 s), la page suivante
// est servie, puis il continue sa course vers le haut (0,9 s). Même famille d'easing (ease.inOut) partout.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startCoupe } from './coupe';
import { startMenu } from './menu';
import { startPages } from './pages';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.9, ease: ease.inOut, delay: 0.05 })
      .set(c, { autoAlpha: 0 }),
  });
  startIdle();
  startCoupe();
  startMenu();
  startPages();
}
