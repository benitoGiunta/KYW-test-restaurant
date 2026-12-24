// d12 : farde (toutes pages), table animée (desktop), badge qui se retourne, compteur qui avance,
// transition courte (feuille grise) précédée de la fermeture de la farde quand on part demander un rendez-vous.
import { gsap } from 'gsap';
import { onPage, setTransition, prefersReducedMotion } from '../engine';
import { initFarde } from './farde';
import { initTable, initBadges, fermerFarde } from './table';

let fermer = false;

export function setupMotion() {
  setTransition({
    leave: async (c) => {
      if (fermer) { fermer = false; await fermerFarde(); }
      return gsap.timeline().set(c, { autoAlpha: 1 })
        .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: 'power3.inOut' });
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.55, ease: 'power3.inOut' })
      .set(c, { autoAlpha: 0 }),
  });

  // Le bouton de la table n'attend jamais la farde : la fermeture joue pendant le chargement de la page suivante.
  document.addEventListener('click', (ev) => {
    const a = (ev.target as HTMLElement).closest?.('.table [data-demande]');
    if (a && !prefersReducedMotion()) fermer = true;
  }, true); // capture : avant le routeur d'Astro, qui lance leave() dans le même clic


  onPage(({ intro }) => {
    const finFarde = initFarde();
    const finTable = initTable(intro);
    const finBadges = initBadges();
    let avant = -1;
    const compter = (ev: Event) => {
      const n = (ev as CustomEvent<{ n: number }>).detail.n;
      if (avant >= 0 && n !== avant && !prefersReducedMotion()) {
        gsap.fromTo('[data-farde-compte]', { yPercent: n > avant ? 60 : -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, ease: 'power3.out', overwrite: true });
        gsap.fromTo('[data-farde-badge]', { scale: 1.5 }, { scale: 1, duration: 0.45, ease: 'back.out(2)', overwrite: true });
      }
      avant = n;
    };
    document.addEventListener('farde:peinte', compter);
    fermer = false;
    avant = Number(document.querySelector('[data-farde-badge]')?.textContent ?? 0);
    return () => { finFarde(); finTable?.(); finBadges(); document.removeEventListener('farde:peinte', compter); };
  });
}
