// Mouvement « Au confluent » : menu, pilote du courant, transition « les eaux se joignent ».
// Pas de loader (DESIGN.md : il retarderait l'appel), pas de GL.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initMenu } from './menu';
import { initConfluent } from './confluent';

// Deux nappes partent des rives et se joignent au milieu ; le fil vif descend à la jonction ;
// à l'arrivée, l'eau jointe s'écoule vers le bas et découvre la page. 0,8 s par sens.
function transition() {
  const parts = (c: HTMLElement) => ({
    g: c.querySelector('.curtain__panel--g'), d: c.querySelector('.curtain__panel--d'), v: c.querySelector('.curtain__vif'),
  });
  setTransition({
    leave: (c) => {
      const { g, d, v } = parts(c);
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set([g, d], { yPercent: 0 })
        .set(v, { scaleY: 0, yPercent: 0, transformOrigin: '50% 0%' })
        .fromTo(g, { xPercent: -100 }, { xPercent: 0, duration: 0.65, ease: ease.inOut }, 0)
        .fromTo(d, { xPercent: 100 }, { xPercent: 0, duration: 0.65, ease: ease.inOut }, 0)
        .to(v, { scaleY: 1, duration: 0.35, ease: ease.out }, 0.45);
    },
    enter: (c) => {
      const { g, d, v } = parts(c);
      return gsap.timeline()
        .to([g, d, v], { yPercent: 100, duration: 0.8, ease: ease.inOut, stagger: 0.03 })
        .set(c, { autoAlpha: 0 });
    },
  });
}

export function setupMotion() {
  initMenu();
  initConfluent();
  transition();
}
