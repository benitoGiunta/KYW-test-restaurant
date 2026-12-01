// Mouvement global de Roma : appelé une fois par start(setupMotion) dans Base.astro.
// Phase 1 : transition de page minimale (le rideau bitume passe de gauche à droite, « livraison »). La signature (cadran, camionnette
// en orbite, compteurs) est ajoutée en phase 2.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const nom = c.querySelector('.curtain__nom');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panneau, { xPercent: -100 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
        .fromTo(nom, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: ease.out }, 0.25);
    },
    enter: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .to(panneau, { xPercent: 100, duration: 0.7, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
}
