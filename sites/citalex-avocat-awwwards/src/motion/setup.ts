// Point d'entrée du mouvement global, appelé une fois par start() (Base.astro).
// Transition du concept : l'eau (panneau « eau profonde ») traverse l'écran dans le sens du courant,
// de gauche à droite, 0,7 s à l'aller, 0,8 s au retour. Pas de loader (décision de la Concept Card).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { setupFil } from './fil';
import { setupMenu } from './menu';

export function setupMotion(): void {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  setupFil();
  setupMenu();
}
