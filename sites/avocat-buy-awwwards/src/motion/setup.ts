// Appelé une fois par start(setup) : transition du concept et module pilote.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initRegle } from './regle';

export function setup() {
  // Transition : le surligneur passe sur toute la page de gauche à droite, puis la découvre.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.6, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  initRegle();
}
