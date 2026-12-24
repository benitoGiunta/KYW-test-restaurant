// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Verbe : fondre. Changement de page = fondu au travers de la pierre bleue (0,45 s puis 0,7 s), sans
// rideau qui balaie ni mise à l'échelle. Reduced motion : fondu court du moteur (transition.ts).
import { gsap } from 'gsap';
import { setTransition } from '../engine';

const fondu = 'power2.inOut'; // proche de cubic-bezier(.4, 0, .2, 1) des fondus CSS (--fondu)

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c.querySelector('.curtain__panel'), { yPercent: 0 })
      .fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: fondu }),
    enter: (c) => gsap.to(c, { autoAlpha: 0, duration: 0.7, ease: fondu }),
  });
}
