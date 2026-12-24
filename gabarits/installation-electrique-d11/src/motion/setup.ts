// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// C'est ici qu'un gabarit enregistre setTransition, setLoaderFormat, setLoaderExit (et setBackground s'il ajoute le GL).
import { gsap } from 'gsap';
import { ease, setLoaderFormat, setTransition } from '../engine';

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  // La frontière traverse l'écran : un panneau encre entre par la gauche, puis sort par la droite sur la page suivante.
  // Reduced motion : le fondu court du moteur (transition.ts) reste en place.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -101 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 101, duration: 0.85, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}
