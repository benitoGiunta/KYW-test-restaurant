// Point d'entrée unique du mouvement du site : appelé une fois par start(setup) dans Base.astro.
// Transition de page dérivée du concept « relier » : le trait se tire de gauche à droite.
import { gsap } from 'gsap';
import { ease, onPage, setTransition } from '../engine';
import { initTrait } from './trait';
import { initMenu } from './menu';

export function setup() {
  setTransition({
    // Sortie : un panneau d'encre se tire de gauche à droite, mené par un trait framboise.
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -101 }, { xPercent: 0, duration: 0.25, ease: ease.inOut }),
    // Entrée : le même panneau poursuit son trajet vers la droite et découvre la page.
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 101, duration: 0.3, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  initTrait();
  onPage(() => initMenu());
}
