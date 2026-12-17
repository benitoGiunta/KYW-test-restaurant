// Mouvement global (phase 1 : seul le rideau « nappe tirée » est branché ; le reste arrive en phase 2).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  // Verbe « dresser » : la nappe bleue est tirée sur la page de gauche à droite, puis retirée.
  const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel--a')!;
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(panneau(c), { xPercent: -101 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline().to(panneau(c), { xPercent: 101, duration: 0.7, ease: ease.inOut }).set(c, { autoAlpha: 0 }),
  });
}
