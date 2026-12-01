// Motion globale (phase 1 : transition de page minimale, volet rouge. Le moment signature arrive en phase 2).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c.querySelector('.curtain__panel'), { yPercent: 102 }, { yPercent: 0, duration: 0.5, ease: ease.inOut }),
    enter: (c) => gsap.timeline().to(c.querySelector('.curtain__panel'), { yPercent: -102, duration: 0.6, ease: ease.inOut }).set(c, { autoAlpha: 0 }),
  });
}
