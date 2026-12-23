// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition de page : une voie verte traverse l'écran de gauche à droite (la route passe), puis libère la page.
import { gsap } from 'gsap';
import { ease, setLoaderFormat, setTransition } from '../engine';
import './trace';

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100, yPercent: 0 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}
