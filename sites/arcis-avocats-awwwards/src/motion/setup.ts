// Appelé une fois par start(setup). Transition : une assise de pierre sciée monte depuis le bas, se pose
// (arrêt net), puis se lève par le haut sur la page suivante. Pilote : motion/assises.ts.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { assises } from './assises';

export function setup() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.out })
      .fromTo(c.querySelector('.curtain__joint'), { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: ease.out }, 0.2),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__joint'), { scaleX: 0, transformOrigin: '100% 50%', duration: 0.25, ease: ease.inOut })
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: ease.inOut }, 0.1)
      .set(c, { autoAlpha: 0 })
      .set(c.querySelector('.curtain__joint'), { transformOrigin: '0% 50%' }),
  });
  assises();
}
