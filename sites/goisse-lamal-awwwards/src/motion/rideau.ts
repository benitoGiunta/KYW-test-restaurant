// Transition de page du concept : une limite se trace. Le trait rouge (un cordeau de géomètre)
// traverse l'écran de gauche à droite et tire l'encre derrière lui ; à l'arrivée, il repart et
// découvre la page nouvelle. 0,7 s à l'aller, 0,8 s au retour (moins de 1 s par sens).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function initRideau() {
  setTransition({
    leave: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const trait = c.querySelector('.curtain__trait');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panneau, { xPercent: -100 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }, 0)
        .fromTo(trait, { x: 0 }, { x: () => innerWidth, duration: 0.7, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const trait = c.querySelector('.curtain__trait');
      return gsap.timeline()
        .fromTo(panneau, { xPercent: 0 }, { xPercent: 100, duration: 0.8, ease: ease.inOut }, 0)
        .fromTo(trait, { x: 0 }, { x: () => innerWidth, duration: 0.8, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
}
