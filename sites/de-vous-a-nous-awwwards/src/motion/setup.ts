// Mouvement global, appelé une fois par l'adaptateur (engine/astro.ts) : transition, pilote du concept, menu.
// Transition « passer » : le rideau de bois monte et couvre la page avec « vous » ; à l'arrivée la lettre passe d'un
// cran (« nous ») et le rideau découvre la page suivante par le haut. ≤ 1 s par sens.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startLettre, lettreRideau } from './lettre';
import { startMenu, fermerMenu } from './menu';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      fermerMenu();
      const l = lettreRideau(c);
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(l, { '--pos': 1 })
        .fromTo(c.querySelector('.curtain__panel'), { yPercent: 101 }, { yPercent: 0, duration: 0.8, ease: ease.inOut })
        .fromTo(c.querySelector('.curtain__mot'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: ease.out }, 0.25);
    },
    enter: (c) => gsap.timeline()
      .to(lettreRideau(c), { '--pos': 2, duration: 0.3, ease: ease.inOut })
      .to(c.querySelector('.curtain__panel'), { yPercent: -101, duration: 0.65, ease: ease.inOut }, 0.3)
      .set(c, { autoAlpha: 0 }),
  });
  startLettre();
  startMenu();
}
