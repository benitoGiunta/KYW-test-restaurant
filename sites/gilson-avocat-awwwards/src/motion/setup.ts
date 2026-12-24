// Point d'entrée unique du mouvement du site : appelé une fois par start(setup) dans Base.astro.
// Transition « brancher » : un cordon rouge traverse l'écran, le standard s'ouvre depuis lui, puis se
// referme sur lui à l'arrivée et le cordon se débranche (0,55 s par sens). Pilote : standard.ts.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initStandard } from './standard';

export function setup() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__fil'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.3, ease: ease.inOut })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35, ease: ease.inOut }, 0.2),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(50% 0% 50% 0%)', duration: 0.35, ease: ease.inOut })
      .to(c.querySelector('.curtain__fil'), { scaleX: 0, transformOrigin: '100% 50%', duration: 0.3, ease: ease.inOut }, 0.25)
      .set(c, { autoAlpha: 0 }),
  });
  initStandard();
}
