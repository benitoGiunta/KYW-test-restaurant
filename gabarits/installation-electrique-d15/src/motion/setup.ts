// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Verbe : écarter. L'ouverture de la première page est en CSS (base.css, « html.ouvre ») pour être peinte
// dès le premier rendu, sans attendre le JS. Ici : la transition entre pages reprend la porte.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

const vertical = () => matchMedia('(max-width: 899px)').matches;
const battants = (c: HTMLElement) => c.querySelectorAll<HTMLElement>('.curtain__panel');

export function setupMotion() {
  setTransition({
    // La porte se ferme : les deux battants rejoignent la jonction centrale.
    leave: (c) => {
      const axe = vertical() ? 'scaleY' : 'scaleX';
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(battants(c), { [axe]: 0 }, { [axe]: 1, duration: 0.6, ease: ease.inOut });
    },
    // Puis s'écarte sur la page suivante, déjà rendue derrière.
    enter: (c) => {
      const axe = vertical() ? 'scaleY' : 'scaleX';
      return gsap.timeline()
        .to(battants(c), { [axe]: 0, duration: 1, ease: ease.out })
        .set(c, { autoAlpha: 0 })
        .set(battants(c), { clearProps: 'transform' });
    },
  });
}
