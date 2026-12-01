// Point d'entrée du mouvement, appelé une fois par l'adaptateur Astro (engine/astro.ts).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle, startTicket } from './ticket';
import { menuMobile } from './menu';

// Transition : un ticket monte depuis le bas (bord dentelé en tête, ses quatre lignes s'impriment),
// puis se détache vers le haut et découvre la page suivante (0,75 s et 0,8 s).
function transitionTicket() {
  const panneau = (c: HTMLElement) => c.querySelector('.curtain__panel');
  const lignes = (c: HTMLElement) => c.querySelectorAll('.curtain__ticket > *');
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .set(lignes(c), { autoAlpha: 0, y: 10 })
      .fromTo(panneau(c), { yPercent: 102 }, { yPercent: 0, duration: 0.7, ease: ease.inOut }, 0)
      .to(lignes(c), { autoAlpha: 1, y: 0, duration: 0.25, stagger: 0.05, ease: ease.soft }, 0.4),
    enter: (c) => gsap.timeline()
      .to(panneau(c), { yPercent: -102, duration: 0.8, ease: ease.inOut }, 0)
      .set(c, { autoAlpha: 0 }),
  });
}

export function setupMotion(): void {
  transitionTicket();
  startIdle();
  startTicket();
  menuMobile();
}
