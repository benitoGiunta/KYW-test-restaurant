// Appelé une fois par l'adaptateur (start(setup)) : transition du concept, pilote, menu.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initChaises } from './chaises';
import { initMenu } from './menu';

export function setup() {
  // Transition « prendre place » : le panneau noir descend et se pose sur la page, la chaise
  // d'or s'y dessine ; puis il poursuit sa descente et découvre la page suivante (≤ 1 s par sens).
  setTransition({
    leave: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const traits = c.querySelectorAll('[data-trait]');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(traits, { strokeDashoffset: 1.05 })
        .fromTo(panneau, { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut })
        .to(traits, { strokeDashoffset: 0, duration: 0.45, ease: ease.inOut, stagger: 0.05 }, 0.25);
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: 100, duration: 0.75, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  initChaises();
  initMenu();
}
