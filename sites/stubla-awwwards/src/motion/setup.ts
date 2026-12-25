// Appelé une fois au boot (Base.astro). Transition : un volet pétrole (l'ombre) monte sur le mur
// puis se retire ; la lumière revient ensuite raser la nouvelle page (lumiere.ts, intro).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initLumiere } from './lumiere';
import { initMenu } from './menu';

export function setup() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.55, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  initLumiere();
  initMenu();
}
