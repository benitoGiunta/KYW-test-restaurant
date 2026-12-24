// Motion globale du site (phase 2). Pas de préchargeur : la page est peinte au premier rendu.
// Tuiles des mosaïques : entrée en stagger par rangée à l'arrivée dans la fenêtre (power3, 0,7 s).
// Mouvement au repos : aucun, par décision (l'assurance tranquille du concept ; le nom ne bouge que si l'on agit).
// Transition de page : le rideau encre du moteur (engine/transition.ts), cohérent avec les pavés.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

export function setupMotion() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    // Les pavés-titres déplacés plus tard par scripts/noms.ts ne sont pas dans la liste : ils ont leur propre vol.
    const tuiles = gsap.utils.toArray<HTMLElement>('.mosaique > .tuile').filter((t) => t.getBoundingClientRect().top > innerHeight * 0.9);
    if (!tuiles.length) return;
    gsap.set(tuiles, { opacity: 0, y: 28 });
    ScrollTrigger.batch(tuiles, {
      start: 'top 92%',
      once: true,
      // Un nœud monté entre-temps dans une lettre (scripts/noms.ts, data-pose) est exclu : sans ce filtre, ce tween
      // (overwrite) tuait la pose des pavés et laissait visibility: hidden (nom incomplet, 3 chargements sur 10).
      onEnter: (lot) => gsap.to(lot.filter((t) => !t.hasAttribute('data-pose')), { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05, overwrite: true, clearProps: 'opacity,transform' }),
    });
  });
}
