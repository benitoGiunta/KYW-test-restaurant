// Mouvement global, appelé une fois par start(setupMotion) : le rideau de cinéma (deux pans qui se ferment puis
// s'ouvrent, transition de page), le menu plein écran et le module pilote du concept (projecteur de rail + repos).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startMenu } from './menu';
import { startProjecteur } from './projecteur';

export function setupMotion() {
  const pans = (c: HTMLElement) => [c.querySelector<HTMLElement>('.curtain__panel--a')!, c.querySelector<HTMLElement>('.curtain__panel--b')!];
  setTransition({
    leave: (c) => {
      const [g, d] = pans(c);
      return gsap.timeline().set(c, { autoAlpha: 1 })
        .fromTo(g, { xPercent: -101 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
        .fromTo(d, { xPercent: 101 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const [g, d] = pans(c);
      return gsap.timeline()
        .to(g, { xPercent: -101, duration: 0.8, ease: ease.inOut }, 0)
        .to(d, { xPercent: 101, duration: 0.8, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
  startMenu();
  startProjecteur();
}
