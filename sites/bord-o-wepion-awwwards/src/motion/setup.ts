// Motion globale du Bord’O, appelée une fois par l'adaptateur (engine/astro.ts).
// Transition « iris » : l'eau sombre s'ouvre en rond depuis le point de clic (0,8 s), puis se referme
// sur le centre de la nouvelle page (0,85 s). Le pilote du concept est src/motion/bord.ts.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startBord } from './bord';

let ox = 50;
let oy = 50;

export function setupMotion() {
  addEventListener('pointerdown', (e) => { ox = (e.clientX / innerWidth) * 100; oy = (e.clientY / innerHeight) * 100; }, { passive: true });
  addEventListener('keydown', (e) => { if (e.key === 'Enter') { ox = 50; oy = 50; } }, { passive: true });

  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      const at = `at ${ox.toFixed(1)}% ${oy.toFixed(1)}%`;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(150% ${at})`, duration: 0.8, ease: ease.inOut })
        .set(panel, { clipPath: 'none' });
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline({ delay: 0.05 })
        .fromTo(panel, { clipPath: 'circle(75% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)', duration: 0.85, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(panel, { clipPath: 'none' });
    },
  });

  startBord();
}
