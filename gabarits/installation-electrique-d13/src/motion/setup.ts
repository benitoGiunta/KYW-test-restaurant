// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition : un panneau noir câble traverse la page de gauche à droite (le sens du câble), puis libère la suivante.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  const panel = (c: HTMLElement) => c.querySelector('.curtain__panel');
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panel(c), { xPercent: -100 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(panel(c), { xPercent: 100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}
