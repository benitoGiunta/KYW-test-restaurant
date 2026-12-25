// Appelé une fois au boot (Base.astro) : transition du concept, menu mobile, module pilote de l'équerre.
// Transition « à l'équerre » : le rideau entre par la gauche (bras horizontal), puis se lève (bras vertical).
// Son coin bas gauche porte les filets orange de l'équerre (site.css, .curtain__panel). Moins de 1 s par sens.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initMenu } from './menu';
import { initAplomb } from './aplomb';

export function setup() {
  setTransition({
    leave: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(p, { xPercent: -100, yPercent: 0 }, { xPercent: 0, duration: 0.5, ease: ease.inOut });
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.55, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  initMenu();
  initAplomb();
}
