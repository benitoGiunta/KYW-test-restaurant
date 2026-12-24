// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition de page = la mécanique de la scène : le noir gagne depuis la droite (on coupe), puis se retire
// vers la droite sur la nouvelle page (la lumière revient de gauche à droite), même courbe que le voile.
// Aucun préchargeur sur ce gabarit (le premier écran est le hero coupé lui-même).
import { gsap } from 'gsap';
import { setTransition } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.42, ease: 'power2.in' }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.6, ease: 'power3.inOut' })
      .set(c, { autoAlpha: 0 }),
  });
}
