// Motion globale : le couvercle se ferme entre deux pages, le pilote du carton, le repos, le menu mobile.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startCarton } from './carton';
import { menuMobile } from './menu';

export function setupMotion() {
  // Transition : le couvercle du carton se rabat (de bas en haut), puis se relève sur la page suivante.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.8, ease: ease.inOut, delay: 0.05 })
      .set(c, { autoAlpha: 0 }),
  });
  startIdle();
  startCarton();
  menuMobile();
}
