// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Pas de préchargeur : l'entrée du tiroir est le premier moment. Transition entre pages : un panneau couleur
// caisse glisse et se retire, court ; la farde du mémo monte ensuite (base.css, « Tirer »).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  const panneau = (c: HTMLElement) => c.querySelector('.curtain__panel');
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(panneau(c), { yPercent: 100 }, { yPercent: 0, duration: 0.45, ease: ease.inOut, delay: document.documentElement.dataset.tire ? 0.35 : 0 }),
    enter: (c) => gsap.timeline().to(panneau(c), { yPercent: -100, duration: 0.55, ease: ease.inOut }).set(c, { autoAlpha: 0 }).call(() => (document.documentElement.style.removeProperty('--c-curtain'), delete document.documentElement.dataset.tire)),
  });
}
