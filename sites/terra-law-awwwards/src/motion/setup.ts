// Appelé une fois par start(setup). Transition du concept : le trait se trace du haut en bas à sa place
// (25 % au bureau, 0,75 rem au téléphone), puis le rideau s'ouvre depuis le trait vers les deux bords ;
// à l'arrivée il se referme dans le trait, qui se retire vers le bas. Pilote : motion/alignement.ts.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { alignement } from './alignement';

/** Coupe du rideau réduite au trait (en px : GSAP n'interpole pas un calc()). */
function coupe(c: HTMLElement) {
  const t = c.querySelector<HTMLElement>('.curtain__trait')!.getBoundingClientRect();
  return `inset(0px ${Math.max(0, innerWidth - t.right)}px 0px ${t.left}px)`;
}

export function setup() {
  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const trait = c.querySelector('.curtain__trait');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { clipPath: coupe(c) })
        .fromTo(trait, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.35, ease: ease.inOut })
        .to(panel, { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.5, ease: ease.inOut }, 0.25);
    },
    enter: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const trait = c.querySelector('.curtain__trait');
      return gsap.timeline()
        .to(panel, { clipPath: coupe(c), duration: 0.5, ease: ease.inOut })
        .to(trait, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.35, ease: ease.inOut }, 0.4)
        .set(c, { autoAlpha: 0 });
    },
  });
  alignement();
}
