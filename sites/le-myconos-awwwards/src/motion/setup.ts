// Mouvement global, appelé une fois par l'adaptateur (engine/astro.ts).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startNappe } from './nappe';
import { startMenu } from './menu';

export function setupMotion() {
  // Verbe « dresser » : la nappe bleue est tirée sur la page de gauche à droite (0,7 s), puis retirée vers la droite (0,7 s).
  const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel--a')!;
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(panneau(c), { xPercent: -101 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline().to(panneau(c), { xPercent: 101, duration: 0.7, ease: ease.inOut }).set(c, { autoAlpha: 0 }),
  });
  startNappe();
  startMenu();
}
