// Appelé une fois par l'adaptateur (start(setup)). Transition, pilote de la figure, tracés.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { thales, traces } from './thales';

export function setup() {
  // Transition « parallèle » : la bande bleu nuit monte sur la page, son bord or en tête, puis se retire
  // vers le haut ; 0,7 s à l'aller, 0,75 s au retour (≤ 1 s par sens).
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 104 }, { yPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -104, duration: 0.75, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  thales();
  traces();
}
