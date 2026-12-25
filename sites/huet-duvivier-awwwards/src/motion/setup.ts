// Appelé une fois par l'adaptateur (boot). Transition du concept : le rideau passe de gauche à
// droite, mené par un fil lilas qui traverse l'écran (le fil passé de main en main).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initFil } from './fil';
import { initMenu } from './menu';

const bord = () => innerWidth;

export function setup() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100 }, { xPercent: 0, duration: 0.5, ease: ease.inOut }, 0)
      .fromTo(c.querySelector('.curtain__fil'), { x: 0 }, { x: bord, duration: 0.5, ease: ease.inOut }, 0),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.55, ease: ease.inOut }, 0)
      .fromTo(c.querySelector('.curtain__fil'), { x: 0 }, { x: bord, duration: 0.55, ease: ease.inOut }, 0)
      .set(c, { autoAlpha: 0 }),
  });
  initFil();
  initMenu();
}
