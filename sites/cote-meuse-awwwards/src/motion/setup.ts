// Mouvement global (phase 1 : transition de page seule, la phase 2 ajoute la jauge des ponts et les révélations).
// Transition « descendre d'un pont » : le rideau monte du bas comme la coque d'un bateau.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      return gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(panneau, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      return gsap.timeline().to(panneau, { yPercent: -100, duration: 0.7, ease: ease.inOut }, 0).set(c, { autoAlpha: 0 });
    },
  });
}
