// Mouvement global du Bovesse « La buée » : appelé une fois par l'adaptateur (engine/astro.ts).
// Transition : la buée monte sur la vitre (store sapin, 0,7 s), puis la page suivante est essuyée depuis le point de clic
// (masque radial qui s'ouvre, 0,85 s). Pilote : buee.ts. Aucun loader (DESIGN.md, Théâtre).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startBuee } from './buee';
import { startPage } from './page';
import { startMenu } from './menu';

const clic = { x: 50, y: 50 };

export function setupMotion() {
  addEventListener('pointerdown', (e) => {
    clic.x = (e.clientX / innerWidth) * 100;
    clic.y = (e.clientY / innerHeight) * 100;
  }, { passive: true, capture: true });
  addEventListener('keydown', () => { clic.x = 50; clic.y = 50; }, { capture: true }); // au clavier : depuis le centre

  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      gsap.set(panel, { '--cx': `${clic.x}%`, '--cy': `${clic.y}%`, '--h': '0%' });
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: ease.inOut });
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline({ delay: 0.05 })
        .fromTo(panel, { '--h': '0%' }, { '--h': '115%', duration: 0.85, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(panel, { '--h': '0%', clipPath: 'inset(100% 0 0 0)' });
    },
  });

  startBuee();
  startPage();
  startMenu();
}
