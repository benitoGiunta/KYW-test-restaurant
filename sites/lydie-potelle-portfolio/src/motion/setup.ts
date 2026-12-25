// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition « panneau » : un écran de points éteints descend par rangées sur la page (coupe franche, steps),
// puis se retire vers le bas sur la nouvelle, dont le mini-panneau s'allume ligne à ligne (CSS, base.css).
import { gsap } from 'gsap';
import { setTransition } from '../engine';

const RANGEES = 'steps(9)';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: RANGEES }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.5, ease: RANGEES })
      .set(c, { autoAlpha: 0 }),
  });
}
