// Module pilote « La lettre qui change » (patterns.md § 1). Une seule variable : le cran de chaque lettre
// (0 = « v », 1 = « n », vers sa valeur de repos --rest). Elle est distribuée à toutes les lettres du concept :
//   intro  : le h1 de l'accueil lit « De vous / à vous », puis le « v » passe d'un cran à « n » (la phrase en deux temps) ;
//   scroll : la pile du pied passe de « vous » à « nous » à mesure qu'elle entre à l'écran (scrub) ;
//   hesite : sur la 404, la lettre hésite entre les deux, cran par cran.
// Le repos (idle.ts) ajoute une respiration de quelques pour cent du rouleau, le pointeur (ou la vitesse au toucher)
// l'incline. Une seule horloge (gsap.ticker), consommateur en pause hors écran, rien en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

type Item = { el: HTMLElement; rest: number; p: { v: number }; on: boolean; phase: number };

export function startLettre() {
  if (prefersReducedMotion()) return; // --pos reste à --rest (CSS) : la pile lit « nous », immobile
  startIdle();
  onPage(({ intro }) => {
    const items: Item[] = [];
    let t0 = -1; // la respiration s’éteint après 5 s (pas de boucle sans fin)
    document.querySelectorAll<HTMLElement>('[data-lettre]').forEach((el, i) => {
      const rest = parseFloat(el.style.getPropertyValue('--rest')) || 2;
      const item: Item = { el, rest, p: { v: 0 }, on: false, phase: i * 1.7 };
      const mode = el.dataset.lettre;
      if (mode === 'intro') {
        intro.to(item.p, { v: 1, duration: 0.9, ease: ease.inOut }, 0.55);
      } else if (mode === 'hesite') {
        intro.to(item.p, { v: 1, duration: 0.8, ease: ease.inOut }, 0.4);
        gsap.timeline({ repeat: 1, delay: 2.6, repeatDelay: 2.2 })
          .to(item.p, { v: 0, duration: 0.7, ease: ease.inOut })
          .to(item.p, { v: 1, duration: 0.7, ease: ease.inOut }, '+=1.6');
      } else {
        gsap.to(item.p, { v: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 55%', scrub: 0.6 } });
      }
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { item.on = s.isActive; } });
      items.push(item);
      apply(item, 0);
    });
    if (!items.length) return;
    const tick = () => {
      // Respiration : ± 3 % d'un cran pendant 5 s, inclinée par le pointeur (± 6 %). Petite, ambiante (WCAG 2.2.2).
      if (t0 < 0) t0 = idle.t;
      const souffle = 0.03 * Math.max(0, 1 - (idle.t - t0) / 5);
      for (const it of items) if (it.on) apply(it, Math.sin(idle.t * 0.9 + it.phase) * souffle + idle.y * 0.12);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  });
}

function apply(it: Item, drift: number) {
  it.el.style.setProperty('--pos', (it.rest - 1 + it.p.v + drift).toFixed(4));
}

/** Rideau de transition : « vous » couvre la page, passe d'un cran à « nous », puis découvre la suivante. */
export const lettreRideau = (c: HTMLElement) => c.querySelector<HTMLElement>('[data-lettre-rideau]');
