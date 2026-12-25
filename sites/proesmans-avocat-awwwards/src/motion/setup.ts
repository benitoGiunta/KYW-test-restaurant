// Appelé une fois par start(setup). Transition : la marge « après » (bordeaux) avance depuis la droite,
// couvre la page, puis se retire par la gauche (même physique que la ligne du seuil, ≤ 0,5 s par sens).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { seuil } from './seuil';
import { menu } from './menu';
import { ancres } from './ancres';

export function setup() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.5, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  seuil();
  menu();
  ancres();
}
