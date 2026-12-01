// Mouvement global de La Chine : pilote « Composer » (cadran + compteur), menu mobile, transition.
// Rideau cinabre qui monte, nom de la maison au centre, puis dégagement vers le haut.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { startIdle, startCompteur } from './composer';
import { startMenu } from './menu';

export function setupMotion() {
  startIdle();
  startCompteur();
  startMenu();
  setTransition({
    leave: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const nom = c.querySelector('.curtain__nom');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panneau, { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }, 0)
        .fromTo(nom, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: ease.out }, 0.35);
    },
    enter: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .to(panneau, { yPercent: -100, duration: 0.8, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
}
