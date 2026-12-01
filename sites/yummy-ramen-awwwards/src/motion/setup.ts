// Motion globale de Yummy Ramen. Phase 1 : transition de base seulement (deux volets rouges, bandeau de ticket qui passe).
// Phase 2 : la touche s'enfonce, le ticket s'imprime (voir DESIGN.md, Concept Card).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  const volets = (c: HTMLElement) => c.querySelectorAll<HTMLElement>('.curtain__panel');
  setTransition({
    leave: (c) => {
      const [a, b] = volets(c);
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(a, { xPercent: -101 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
        .fromTo(b, { xPercent: -101 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }, 0.06);
    },
    enter: (c) => {
      const [a, b] = volets(c);
      return gsap.timeline()
        .to(b, { xPercent: 101, duration: 0.7, ease: ease.inOut }, 0.05)
        .to(a, { xPercent: 101, duration: 0.7, ease: ease.inOut }, 0.11)
        .set(c, { autoAlpha: 0 });
    },
  });
}
