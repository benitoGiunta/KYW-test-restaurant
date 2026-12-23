// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Verbe : éclairer. La transition de page est un panneau noir dont le bord d'attaque est la ligne ambrée.
import { gsap } from 'gsap';
import { setLoaderFormat, setTransition, ease } from '../engine';
import { initLigne } from './ligne';

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.9, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  initLigne();
}
