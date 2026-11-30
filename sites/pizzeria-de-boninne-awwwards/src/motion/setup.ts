// Mouvement global, appelé une fois par l'adaptateur (engine/astro.ts) avant la première page.
// Pas de loader (Concept Card : le site informe vite), pas de GL.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startFour } from './four';
import { startMenu, closeMenuNow } from './menu';

export function setupMotion() {
  // Transition « enfourner » : la porte en arche, brique, monte depuis le bas et couvre la page,
  // puis continue sa course vers le haut pour découvrir la suivante. 0,75 s et 0,8 s.
  setTransition({
    leave: (c) => {
      closeMenuNow();
      const panel = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.75, ease: ease.inOut });
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  startFour();
  startMenu();
}
