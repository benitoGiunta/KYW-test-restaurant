// Mouvement global (phase 1 : transition de base seulement ; signature « minutage » et repos en phase 2).
// Transition « changement de service » : le rideau Tablier monte du bas (0,6 s) puis se retire vers le haut (0,7 s).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel')!;
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panneau(c), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.6, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(panneau(c), { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: ease.inOut }, 0.05)
      .set(c, { autoAlpha: 0 })
      .set(panneau(c), { clearProps: 'clipPath' }),
  });
}
