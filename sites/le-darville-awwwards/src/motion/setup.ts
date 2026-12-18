// Motion globale du D'Arville. Phase 1 : transition de page seule (rideau vert qui monte, comme un pas en avant).
// Le sentier qui se trace et l'état de repos viennent en phase 2.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c.querySelector('.curtain__panel'), { yPercent: 101 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }),
    enter: (c) => gsap.timeline().to(c.querySelector('.curtain__panel'), { yPercent: -101, duration: 0.7, ease: ease.inOut }, 0.05).set(c, { autoAlpha: 0 }),
  });
}
