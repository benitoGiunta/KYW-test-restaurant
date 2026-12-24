// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Verbe : envelopper. Une seule courbe, « trait » (la plume qui accélère puis se pose), partout où le trait bouge.
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { setTransition } from '../engine';

gsap.registerPlugin(CustomEase);
CustomEase.create('trait', 'M0,0 C0.6,0 0.2,1 1,1');

export function setupMotion() {
  // Transition de page : une feuille de papier passe, bordée d'un trait minium, de gauche à droite.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -101 }, { xPercent: 0, duration: 0.55, ease: 'trait' }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 101, duration: 0.6, ease: 'trait' })
      .set(c, { autoAlpha: 0 }),
  });
}
