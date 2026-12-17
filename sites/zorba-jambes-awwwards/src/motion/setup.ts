// Mouvement global : pilote « enseigne » (une variable --allume pour tout le néon), transition « nappe »,
// menu mobile. Appelé une fois par boot() (engine/astro.ts).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { pilote, startIdle, eteindre } from './enseigne';
import { menu } from './menu';

export function setupMotion() {
  // Transition « nappe » : l'enseigne s'éteint, la nappe rouge et blanche est tirée sur la table depuis la
  // gauche, puis relevée vers la droite sur la page suivante, qui se rallume (intro). 0,95 s et 0,8 s.
  setTransition({
    leave: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .add(eteindre(), 0)
        .set(c, { autoAlpha: 1 }, 0.15)
        .fromTo(p, { xPercent: -100 }, { xPercent: 0, duration: 0.8, ease: ease.inOut }, 0.15);
    },
    enter: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .to(p, { xPercent: 100, duration: 0.8, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(p, { xPercent: -100 });
    },
  });
  pilote();
  menu();
  startIdle();
}
