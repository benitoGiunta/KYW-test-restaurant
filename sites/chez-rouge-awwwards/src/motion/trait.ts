// Module pilote du concept « le trait » (patterns.md § 1) : une feuille blanche, un trait d'encre, un seul rouge.
// Variable distribuée : l'avance du trait (intro puis défilement), la vitesse de défilement et le pointeur
// (idle.ts). Elle porte : le tracé de la façade, l'allumage du panneau rouge, les filets qui se tracent,
// la ligne de rue qui défile (repos), le jour courant du tableau de la semaine.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

// Filets d'encre (border-top) redessinés de gauche à droite au défilement.
const FILETS = '.rule, .ligne, .plat:not(:first-child), .rubrique, .boissons, .liste-trait li, .presse li, .horaires li, .fiche, .pied, .affiche__lieu';

export function startTrait() {
  onPage(({ intro }) => {
    const reduced = prefersReducedMotion();
    const nettoyages: (() => void)[] = [];

    // Jour courant : la colonne du jour s'allume (lundi = 0).
    const jour = (new Date().getDay() + 6) % 7;
    document.querySelectorAll<HTMLTableRowElement>('.semaine tr').forEach((tr) => {
      tr.children[jour + 1]?.classList.add('is-today');
    });

    if (reduced) return () => document.querySelectorAll('.is-today').forEach((c) => c.classList.remove('is-today'));

    // 1. Filets qui se tracent.
    const filets = gsap.utils.toArray<HTMLElement>(FILETS);
    filets.forEach((f) => { f.classList.add('trace'); gsap.set(f, { '--t': 0 }); });
    const lots = ScrollTrigger.batch(filets, {
      start: 'top 94%', once: true,
      onEnter: (lot) => gsap.to(lot, { '--t': 1, duration: 0.9, ease: ease.out, stagger: 0.06 }),
    });
    nettoyages.push(() => { lots.forEach((s) => s.kill()); filets.forEach((f) => { f.classList.remove('trace'); f.style.removeProperty('--t'); }); });

    // 2. Signature : la façade se trace du toit à la rue, puis le panneau CHEZ ROUGE s'allume.
    const facade = document.querySelector<HTMLElement>('[data-facade]');
    if (facade) {
      gsap.set(facade, { '--trace': 0, '--lum': 0 });
      intro
        .to(facade, { '--trace': 1, duration: 1.5, ease: ease.inOut }, 0.15)
        .to(facade, { keyframes: { '--lum': [0, 0.7, 0.15, 1, 0.55, 1] }, duration: 0.7, ease: 'none' }, 1.45);
    }

    // 3. Repos : la ligne de rue défile (passants) et le panneau respire quelques secondes, puis tout se fixe.
    const sols = gsap.utils.toArray<HTMLElement>('[data-sol]');
    let x = 0; let actifs = 0; let lumPrete = false; let debut = -1;
    if (facade) intro.call(() => { lumPrete = true; }, [], 2.2); else lumPrete = true;
    const tick = () => {
      const r = gsap.ticker.deltaRatio();
      // Repos limité à 2,5 s après l’intro (moins de 5 s en tout) ; ensuite seul le défilement fait avancer la rue.
      if (lumPrete && debut < 0) debut = idle.t;
      const repos = debut < 0 || idle.t - debut < 2.5;
      x += ((repos ? 1.2 : 0) + Math.abs(idle.v) * 4) * r; // px par frame à 60 Hz
      const pos = `${-(x % 24)}px`;
      sols.forEach((s) => s.style.setProperty('--sol-x', pos));
      if (facade && lumPrete) {
        const souffle = repos ? 0.8 + 0.2 * Math.sin(idle.t * 1.8) : 1;
        facade.style.setProperty('--lum', String(gsap.utils.clamp(0.72, 1, souffle)));
      }
    };
    const vus = new Set<Element>();
    const obs = sols.concat(facade ? [facade] : []).map((el) => ScrollTrigger.create({
      trigger: el, start: 'top bottom', end: 'bottom top',
      onToggle: (s) => { s.isActive ? vus.add(el) : vus.delete(el); const n = vus.size; if (n && !actifs) gsap.ticker.add(tick); if (!n && actifs) gsap.ticker.remove(tick); actifs = n; },
    }));
    nettoyages.push(() => { gsap.ticker.remove(tick); obs.forEach((s) => s.kill()); });

    return () => { nettoyages.forEach((n) => n()); document.querySelectorAll('.is-today').forEach((c) => c.classList.remove('is-today')); };
  });
}
