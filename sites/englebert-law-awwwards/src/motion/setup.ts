// Appelé une fois par start() (engine/astro.ts) : transition, pilote du concept, menu.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { setupTrait } from './trait';
import { setupMenu } from './menu';

export function setupMotion() {
  // Transition : les trois traits du logo couvrent la page, puis se lèvent vers la droite (≈ 0,7 s aller-retour).
  const barres = (c: HTMLElement) => c.querySelectorAll('.curtain__panel i');
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(barres(c), { xPercent: -101 }, { xPercent: 0, duration: 0.28, stagger: 0.03, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(barres(c), { xPercent: 101, duration: 0.32, stagger: 0.03, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  setupTrait();
  setupMenu();
}
