// Motion globale de Pizza Mania. Phase 1 : transition de page minimale (rideau noir du four, un seul volet), rien d'autre.
// La signature (index de 40 pizzas) et le repos sont posés en phase 2.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c.querySelector('.curtain__panel'), { yPercent: 101 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0),
    enter: (c) => gsap.timeline().to(c.querySelector('.curtain__panel'), { yPercent: -101, duration: 0.7, ease: ease.inOut }, 0.05).set(c, { autoAlpha: 0 }),
  });
}
