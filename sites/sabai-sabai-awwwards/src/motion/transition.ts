// Transition de page « deux temps » : le rideau orange se pose en deux bandes, la pleine (mot en 800)
// puis la douce (mot en 200) 0,14 s après ; à l'arrivée, elles se lèvent dans le même ordre. ≤ 1 s par sens.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

export function transitionDeuxTemps() {
  setTransition({
    leave: (c) => {
      const [a, b] = c.querySelectorAll<HTMLElement>('.rideau');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(a, { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
        .fromTo(b, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0.14);
    },
    enter: (c) => {
      const [a, b] = c.querySelectorAll<HTMLElement>('.rideau');
      return gsap.timeline()
        .to(a, { yPercent: -100, duration: 0.6, ease: ease.inOut }, 0)
        .to(b, { yPercent: 100, duration: 0.6, ease: ease.inOut }, 0.12)
        .set(c, { autoAlpha: 0 });
    },
  });
}
