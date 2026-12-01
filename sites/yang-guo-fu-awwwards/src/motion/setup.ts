// Mouvement global, appelé une fois par start() : pas de loader (décision de concept, DESIGN.md).
// Transition « le bouillon monte » : l'aplat orange remplit l'écran par le bas, surface bombée qui
// s'aplanit (ménisque), puis se retire vers le haut sur la page suivante. 0,75 s puis 0,8 s.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startBol, startIdle } from './bol';
import { menuMobile } from './menu';

const bombe = { borderTopLeftRadius: '50% 18vh', borderTopRightRadius: '50% 18vh' };
const plat = { borderTopLeftRadius: '50% 0vh', borderTopRightRadius: '50% 0vh' };

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel');
      const han = c.querySelector<HTMLElement>('.curtain__han');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { yPercent: 100, ...bombe }, { yPercent: 0, ...plat, duration: 0.75, ease: ease.inOut })
        .fromTo(han, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: ease.out }, 0.35);
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel');
      const han = c.querySelector<HTMLElement>('.curtain__han');
      return gsap.timeline()
        .to(han, { yPercent: -60, autoAlpha: 0, duration: 0.35, ease: ease.soft })
        .to(panel, { yPercent: -100, duration: 0.8, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
  startBol();
  startIdle();
  menuMobile();
}
