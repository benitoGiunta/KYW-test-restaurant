// Mouvement global, appelé une fois par start(setupMotion) : transition « borner » et code de page.
// Tout le code DOM passe par onPage() (nettoyé à chaque navigation) ; une seule horloge (gsap.ticker, via GSAP).
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, setTransition } from '../engine';
import { pointeur, startIdle, tracerAuDefilement, tracerLimites, tracerPlan } from './plan';

export function setupMotion() {
  // Transition de page dérivée du verbe : une borne se pose à gauche, la limite traverse l'écran,
  // la pierre bleue s'ouvre depuis cette limite (0,85 s) ; à l'arrivée, elle se replie vers le haut (0,7 s).
  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const trait = c.querySelector('.curtain__trait');
      const borne = c.querySelector('.curtain__borne');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { scaleY: 0, transformOrigin: '50% 50%' })
        .set(trait, { scaleX: 0, autoAlpha: 1, transformOrigin: '0% 50%' })
        .fromTo(borne, { scale: 0, autoAlpha: 1 }, { scale: 1, duration: 0.25, ease: ease.spring }, 0)
        .to(trait, { scaleX: 1, duration: 0.4, ease: ease.inOut }, 0.1)
        .to(panel, { scaleY: 1, duration: 0.45, ease: ease.inOut }, 0.4);
    },
    enter: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const marques = c.querySelectorAll('.curtain__trait, .curtain__borne');
      return gsap.timeline()
        .to(marques, { autoAlpha: 0, duration: 0.2, ease: ease.soft }, 0)
        .to(panel, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.7, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });

  startIdle();

  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const nettoyages: (() => void)[] = [];
    // Signature : le plan du hero (accueil, 404) se trace avec l'intro de la page.
    const plan = document.querySelector<HTMLElement>('.hero [data-plan]');
    if (plan) {
      intro.add(tracerPlan(plan).play(), 0.1);
      nettoyages.push(pointeur(plan));
    }
    tracerLimites(document);
    tracerAuDefilement(document);
    return () => nettoyages.forEach((n) => n());
  });
}
