// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Verbe : diagnostiquer. Tout est court, net, sans rebond ; rien ne bouge au repos (décision DESIGN.md).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setTransition, onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

// Listes révélées doucement à l'arrivée dans l'écran (jamais celles déjà visibles au chargement).
const LISTES = '.filets, .etapes, .communes, .tarifs, .paliers, .chantiers, .accordeon, .footer__cols';

export function setupMotion() {
  // Transition de page : un panneau nuit bordé d'orange balaie l'écran (le faisceau passe), 0,4 s par sens.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 101 }, { yPercent: 0, duration: 0.4, ease: 'power3.inOut' }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -101, duration: 0.45, ease: 'power3.inOut' })
      .set(c, { autoAlpha: 0 }),
  });

  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>(LISTES).forEach((liste) => {
      if (liste.closest('[data-reveal]') || liste.getBoundingClientRect().top < innerHeight * 0.9) return;
      const items = Array.from(liste.children).filter((el) => (el as HTMLElement).offsetParent !== null);
      if (!items.length) return;
      gsap.from(items, {
        y: 14,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: liste, start: 'top 90%', once: true },
      });
    });
  });
}
