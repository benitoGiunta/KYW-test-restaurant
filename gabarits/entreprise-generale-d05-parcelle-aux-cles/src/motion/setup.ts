// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Pas de loader (le hero est peint au premier rendu) : l'ouverture claque avec l'intro.
// Transition de page dans le verbe : un cordeau claque au milieu de l'écran, l'aplat se referme sur lui,
// puis se relève sur la page suivante.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { initCordeau } from './cordeau';

export function setupMotion() {
  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const ligne = c.querySelector('.curtain__ligne');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { yPercent: 0, clipPath: 'inset(50% 0% 50% 0%)' })
        .fromTo(ligne, { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 0.15, ease: ease.out })
        .to(panel, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut }, 0.1);
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__ligne'), { autoAlpha: 0, duration: 0.15 }, 0)
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: ease.inOut }, 0)
      .set(c, { autoAlpha: 0 }),
  });
  initCordeau();
}
