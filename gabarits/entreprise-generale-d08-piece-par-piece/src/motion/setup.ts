// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Verbe : traverser. La transition de page est un travelling : un aplat vert profond entre par la droite,
// couvre la page, puis repart par la gauche en découvrant la suivante (≤ 0,9 s par sens).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

export function setupMotion() {
  const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel')!;
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panneau(c), { xPercent: 100, yPercent: 0 }, { xPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(panneau(c), { xPercent: -100, duration: 0.85, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}
