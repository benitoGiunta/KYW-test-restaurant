// Motion globale du Bovesse : phase 1 = transition de base (rideau sapin qui monte comme un store). La buée (phase 2) s'ajoute ici.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(panel, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: ease.inOut });
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline({ delay: 0.05 }).to(panel, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: ease.inOut }).set(c, { autoAlpha: 0 });
    },
  });
}
