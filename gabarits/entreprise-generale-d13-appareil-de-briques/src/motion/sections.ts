// Entrées hors du mur : fondu décalé des échantillons, services, garanties, étapes et bandes de matière.
// Seulement ce qui est sous la ligne de flottaison au chargement (rien de déjà peint ne disparaît).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

const CIBLES = '.echantillons > *, .services > li, .garanties > dt, .garanties > dd, .lignes > li, .matiere, .flanc__rangs';

export function setupSections() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    const els = [...document.querySelectorAll<HTMLElement>(CIBLES)].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.92);
    if (!els.length) return;
    gsap.set(els, { autoAlpha: 0, y: 28 });
    ScrollTrigger.batch(els, {
      start: 'top 90%',
      once: true,
      onEnter: (lot) => { gsap.to(lot, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' }); },
    });
  });
}
