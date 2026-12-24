// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition de page : le rideau est un panneau de lamelles noires qui se ferment de gauche à droite ; la page
// suivante se découvre par l'entrée de son affiche de tête (lamelles « face vide » en CSS, Affiche.astro).
import { gsap } from 'gsap';
import { setTransition, isMobile } from '../engine';
import './panneau';
import './vitrine';
import './pastille';
import './ancres';
import './menu';

export function setupMotion() {
  setTransition({
    leave: (rideau) => {
      const lames = [...rideau.querySelectorAll<HTMLElement>('.curtain__panel i')].filter((l) => l.offsetWidth > 0);
      return gsap
        .timeline()
        .set(rideau, { autoAlpha: 1 })
        .fromTo(
          lames,
          { rotationY: -90, transformPerspective: 1400 },
          { rotationY: 0, duration: 0.42, ease: 'power2.out', stagger: isMobile() ? 0.04 : 0.014 },
        );
    },
    enter: (rideau) => gsap.timeline().set(rideau, { autoAlpha: 0 }),
  });
}
