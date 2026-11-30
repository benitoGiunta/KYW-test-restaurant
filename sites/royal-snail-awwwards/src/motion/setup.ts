// Mouvement global (phase 1 : rideau seul ; l'iris du hublot, le repos et les hovers arrivent en phase 2).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  // Le rideau est un iris : un disque bleu piscine s'ouvre depuis le centre, puis se referme sur la page suivante.
  setTransition({
    leave: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(p, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.7, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline().to(p, { clipPath: 'circle(0% at 50% 50%)', duration: 0.7, ease: ease.inOut }, 0).set(c, { autoAlpha: 0 });
    },
  });
}
