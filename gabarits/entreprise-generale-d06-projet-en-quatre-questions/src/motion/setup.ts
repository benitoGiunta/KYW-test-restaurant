// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Pas de loader (le bon doit être peint tout de suite). Transition : une feuille ardoise monte et repart, courte.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initFiche } from './fiche';

export function setupMotion() {
  initFiche();
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}
