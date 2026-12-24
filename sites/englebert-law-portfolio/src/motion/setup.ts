// Motion globale du gabarit (verbe : espacer). Pas de préchargeur ; transition de page en trois bandes qui
// se referment comme trois lignes, puis s'écartent depuis l'interligne du milieu.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initEmpile } from './empile';
import { initEspace } from './espace';
import { initMenu } from './menu';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelectorAll('.curtain__panel'), { yPercent: 101, scaleY: 1 }, { yPercent: 0, duration: 0.7, ease: ease.inOut, stagger: 0.06 }),
    enter: (c) => {
      const [haut, milieu, bas] = c.querySelectorAll<HTMLElement>('.curtain__panel');
      return gsap.timeline({ defaults: { duration: 0.9, ease: ease.inOut } })
        .to(haut, { yPercent: -101 }, 0)
        .to(bas, { yPercent: 101 }, 0)
        .to(milieu, { scaleY: 0 }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
  initEmpile();
  initEspace();
  initMenu();
}
