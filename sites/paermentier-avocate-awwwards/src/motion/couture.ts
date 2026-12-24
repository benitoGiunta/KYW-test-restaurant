// Transition de page tirée du concept (patterns.md § 8) : les deux pans, turquoise et prune,
// se referment sur la couture (7/12) et l'esperluette s'y pose ; à l'arrivée, ils s'écartent
// depuis la couture. 0,8 s à l'aller, 0,9 s au retour.
import { gsap } from 'gsap';
import { ease } from '../engine';
import type { Transition } from '../engine/transition';

const q = (c: HTMLElement, s: string) => c.querySelector<HTMLElement>(s);

export const couture: Transition = {
  leave: (c) => gsap.timeline()
    .set(c, { autoAlpha: 1 })
    .fromTo(q(c, '.couture__g'), { xPercent: -100 }, { xPercent: 0, duration: 0.75, ease: ease.inOut }, 0)
    .fromTo(q(c, '.couture__d'), { xPercent: 100 }, { xPercent: 0, duration: 0.75, ease: ease.inOut }, 0)
    .fromTo(q(c, '.couture__signe'), { autoAlpha: 0, rotation: -30, scale: 0.6 }, { autoAlpha: 1, rotation: 0, scale: 1, duration: 0.45, ease: ease.out }, 0.35),
  enter: (c) => gsap.timeline()
    .to(q(c, '.couture__signe'), { autoAlpha: 0, rotation: 20, scale: 0.8, duration: 0.3, ease: ease.soft }, 0)
    .to(q(c, '.couture__g'), { xPercent: -100, duration: 0.8, ease: ease.inOut }, 0.1)
    .to(q(c, '.couture__d'), { xPercent: 100, duration: 0.8, ease: ease.inOut }, 0.1)
    .set(c, { autoAlpha: 0 }),
};
