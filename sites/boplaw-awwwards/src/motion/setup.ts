// Appelé une fois par start(setup) : transition du concept, pilote du trait, menu mobile.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initTrait } from './trait';
import { initMenu } from './menu';

export function setup() {
  // Transition : le bleu descend du haut, le blanc monte du bas ; ils se rejoignent sur le trait (0,6 s),
  // puis se retirent chacun de son côté sur la nouvelle page (0,7 s).
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__haut'), { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
      .fromTo(c.querySelector('.curtain__bas'), { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__haut'), { yPercent: -100, duration: 0.7, ease: ease.inOut }, 0)
      .to(c.querySelector('.curtain__bas'), { yPercent: 100, duration: 0.7, ease: ease.inOut }, 0)
      .set(c, { autoAlpha: 0 }),
  });
  initTrait();
  initMenu();
}
