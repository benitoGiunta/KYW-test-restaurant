// Mouvement global du site : une fois, côté client, avant la première page.
// Pas de loader (Concept Card : le téléphone d'abord). Transition : changement de voie,
// la chaussée glisse latéralement avec son marquage en tête (0,35 s puis 0,45 s).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { setupLigne } from './ligne';
import { fermerMenu, setupMenu } from './menu';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      fermerMenu();
      const panneau = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panneau, { xPercent: -101 }, { xPercent: 0, duration: 0.35, ease: ease.inOut });
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 101, duration: 0.45, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  setupLigne();
  setupMenu();
}
