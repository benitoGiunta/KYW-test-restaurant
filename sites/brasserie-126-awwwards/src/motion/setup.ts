// Motion globale. Deux battants de porte, un par côté, se rejoignent sur l'axe
// puis s'écartent : on traverse la maison d'une pièce à l'autre (0,7 s puis 0,8 s, ease.inOut).
// Le module pilote (maison.ts) et le menu mobile (volet.ts) sont branchés ici, une seule fois.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle, startMaison } from './maison';
import { startVolet } from './volet';

export function setupMotion() {
  startIdle();
  startMaison();
  startVolet();
  const battants = (c: HTMLElement) => c.querySelectorAll<HTMLElement>('.curtain__panel');
  setTransition({
    leave: (c) => {
      const [a, b] = battants(c);
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(a, { xPercent: -101 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }, 0)
        .fromTo(b, { xPercent: 101 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }, 0.04);
    },
    enter: (c) => {
      const [a, b] = battants(c);
      return gsap.timeline()
        .to(a, { xPercent: -101, duration: 0.8, ease: ease.inOut }, 0.05)
        .to(b, { xPercent: 101, duration: 0.8, ease: ease.inOut }, 0.09)
        .set(c, { autoAlpha: 0 });
    },
  });
}
