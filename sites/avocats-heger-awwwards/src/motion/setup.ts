// Phase 2 : transition du constat (les colonnes A et B se referment puis se rouvrent),
// module pilote (le stylo) et menu mobile. Appelé une fois par start() dans Base.astro.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { constat } from './constat';
import { menu } from './menu';

export function setup() {
  setTransition({
    leave: (c) => {
      const [a, b] = c.querySelectorAll('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(a, { xPercent: -101 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
        .fromTo(b, { xPercent: 101 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }, 0.06);
    },
    enter: (c) => {
      const [a, b] = c.querySelectorAll('.curtain__panel');
      return gsap.timeline()
        .to(a, { xPercent: -101, duration: 0.65, ease: ease.inOut }, 0.05)
        .to(b, { xPercent: 101, duration: 0.65, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
  constat();
  menu();
}
