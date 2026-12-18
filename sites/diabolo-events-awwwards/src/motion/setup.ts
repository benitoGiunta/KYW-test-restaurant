// Appelé une fois par l’adaptateur (start(setupMotion)) : transition du concept, repos, pilote.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startTour } from './tour';

export function setupMotion() {
  // Rideau à damier : le panneau rouge traverse l’écran de gauche à droite, drapeau à damier en
  // tête, et ressort de l’autre côté (le tour se boucle). 0,8 s par sens.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100 }, { xPercent: 0, duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  startIdle();
  startTour();
}
