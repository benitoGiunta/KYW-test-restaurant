// Phase 1 : transition de page minimale (rideau fuchsia qui traverse, coupe franche). Signature et hovers : phase 2.
import { gsap } from 'gsap';
import { setTransition, onScroll, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c.querySelector('.curtain__panel'), { xPercent: 105 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }),
    enter: (c) => gsap.timeline().to(c.querySelector('.curtain__panel'), { xPercent: -105, duration: 0.7, ease: ease.inOut }).set(c, { autoAlpha: 0 }),
  });
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 200 && y > last);
    last = y;
  });
}
