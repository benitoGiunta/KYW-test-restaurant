// Mouvement du site, appelé une fois par start(setupMotion) depuis Base.astro.
// Transition du concept : la page suivante rayonne depuis le point de clic (disque tomate qui s'ouvre,
// 0,8 s), puis le disque se referme vers le centre de l'écran, comme vers le four (0,8 s).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startAnneaux } from './anneaux';
import { startMenu } from './menu';

const point = { x: 50, y: 50 }; // en % de la fenêtre ; clavier = centre

export function setupMotion() {
  addEventListener('pointerdown', (e) => {
    point.x = (e.clientX / innerWidth) * 100;
    point.y = (e.clientY / innerHeight) * 100;
  }, { passive: true, capture: true });
  addEventListener('keydown', () => { point.x = 50; point.y = 50; }, { passive: true, capture: true });

  setTransition({
    leave: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      const at = `at ${point.x.toFixed(1)}% ${point.y.toFixed(1)}%`;
      return gsap.timeline()
        .set(p, { yPercent: 0 })
        .set(c, { autoAlpha: 1 })
        .fromTo(p, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(150% ${at})`, duration: 0.8, ease: ease.inOut });
    },
    enter: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .fromTo(p, { clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)', duration: 0.8, ease: ease.inOut }, 0.05)
        .set(c, { autoAlpha: 0 });
    },
  });

  startAnneaux();
  startMenu();
}
