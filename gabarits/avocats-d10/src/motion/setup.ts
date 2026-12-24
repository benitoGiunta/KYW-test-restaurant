// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Pas de préchargeur (l'entrée du panneau 01 est l'intro, en CSS). Transition : un panneau brun de la pile
// monte sur la page, puis repart vers le haut ; la page d'arrivée pose son panneau de tête (styles/motion.css).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initPile } from './pile';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.65, ease: ease.inOut })
      .to('#main', { scale: 0.96, opacity: 0.6, transformOrigin: '50% 30vh', duration: 0.65, ease: ease.inOut }, 0),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.7, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  initPile();
}
