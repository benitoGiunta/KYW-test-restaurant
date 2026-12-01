// Motion globale de Yummy Ramen (concept « kenbaiki »).
// Transition de page : le ticket sort de la fente. Une bande de papier thermique puis le bandeau rouge descendent
// sur la page (bord denté en bas), puis continuent leur course vers le bas pour livrer la page suivante.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { initKenbaiki } from './kenbaiki';
import { initMenu } from './menu';

export function setupMotion() {
  const volets = (c: HTMLElement) => c.querySelectorAll<HTMLElement>('.curtain__panel');
  setTransition({
    leave: (c) => {
      const [a, b] = volets(c);
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(b, { yPercent: -102 }, { yPercent: 0, duration: 0.55, ease: ease.inOut }, 0)
        .fromTo(a, { yPercent: -102 }, { yPercent: 0, duration: 0.55, ease: ease.inOut }, 0.08);
    },
    enter: (c) => {
      const [a, b] = volets(c);
      return gsap.timeline()
        .to(a, { yPercent: 102, duration: 0.65, ease: ease.inOut }, 0.05)
        .to(b, { yPercent: 102, duration: 0.65, ease: ease.inOut }, 0.12)
        .set(c, { autoAlpha: 0 });
    },
  });
  initKenbaiki();
  initMenu();
}
