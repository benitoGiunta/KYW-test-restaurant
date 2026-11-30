// Mouvement global de Loco : transition « carreaux » (huit carreaux de l'identité se retournent
// pour couvrir la page, puis se retournent pour la découvrir), module pilote et menu.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initMenu } from './menu';
import { startCarreaux } from './carreaux';

const tuiles = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('.curtain__tuile')];

export function setupMotion() {
  setTransition({
    // Couvrir : 0,42 s + 7 x 0,05 s = 0,77 s.
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(tuiles(c), { rotationY: -90 }, { rotationY: 0, duration: 0.42, ease: ease.soft, stagger: { each: 0.05, from: 'random' } }),
    // Découvrir : même geste, de l'autre côté de la tranche, 0,84 s.
    enter: (c) => gsap.timeline()
      .to(tuiles(c), { rotationY: 90, duration: 0.42, ease: 'power3.in', stagger: { each: 0.06, from: 'random' } })
      .set(c, { autoAlpha: 0 }),
  });
  startCarreaux();
  initMenu();
}
