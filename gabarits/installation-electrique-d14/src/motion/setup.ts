// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition « porte de tableau » : un panneau charbon à chants laiton glisse sur la page (fermer), puis
// continue sa course et découvre la suivante (ouvrir). Même courbe et même durée que le zoom de la notice.
// Mouvement réduit : le moteur remplace la transition par un fondu de 0,2 s (engine/transition.ts).
import { gsap } from 'gsap';
import { setTransition } from '../engine';

const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel')!;

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panneau(c), { xPercent: -100 }, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' }),
    enter: (c) => gsap.timeline()
      .to(panneau(c), { xPercent: 100, duration: 0.65, ease: 'power3.inOut' })
      .set(c, { autoAlpha: 0 }),
  });
}
