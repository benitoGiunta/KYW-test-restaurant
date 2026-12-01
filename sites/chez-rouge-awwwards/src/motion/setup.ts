// Branchements du mouvement, appelés une fois par l'adaptateur (start(setupMotion)).
// Concept : le trait. Pas de loader (premier cadre = l'affiche), pas de GL (décision DESIGN.md).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startTrait } from './trait';
import { startMenu, fermerMenu } from './menu';

export function setupMotion() {
  // Transition : un trait rouge se tire de gauche à droite au milieu de l'écran, s'ouvre en aplat
  // (le panneau qui s'allume), puis se retire vers le haut sur la nouvelle page. 0,8 s par sens.
  setTransition({
    leave: (c) => {
      fermerMenu();
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(p, { '--ct': '49.5%', '--cb': '49.5%', '--cr': '100%' }, { '--cr': '0%', duration: 0.35, ease: ease.out })
        .to(p, { '--ct': '0%', '--cb': '0%', duration: 0.45, ease: ease.inOut });
    },
    enter: (c) => {
      const p = c.querySelector('.curtain__panel');
      return gsap.timeline()
        .to(p, { '--cb': '100%', duration: 0.8, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(p, { '--ct': '0%', '--cb': '0%', '--cr': '0%' });
    },
  });
  startIdle();
  startTrait();
  startMenu();
}
