// Mouvement « Le trait » : appelé une fois par l'engine (boot), avant la première page.
// Transition : un trait vertical se tire au bord gauche, s'élargit et couvre la page (0,8 s),
// puis se retire vers la droite sur la page suivante (0,6 s). Pas de loader (décision DESIGN.md).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initAncres } from './ancres';
import { initTrait } from './trait';

export function setupMotion() {
  initAncres();
  initTrait();
  setTransition({
    leave: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(p, { clipPath: 'inset(0% 99.7% 100% 0%)' }, { clipPath: 'inset(0% 99.7% 0% 0%)', duration: 0.3, ease: ease.inOut })
        .to(p, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.inOut });
    },
    enter: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .to(p, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.6, ease: ease.inOut })
        .set(c, { autoAlpha: 0 });
    },
  });
}
