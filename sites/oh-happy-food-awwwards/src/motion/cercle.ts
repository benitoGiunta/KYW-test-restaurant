// Module pilote « le cercle » (patterns.md § 1). Une variable, la rotation de la table, distribuée à
// tout ce qui est rond : l'assiette du hero, les cercles du mur, les vignettes du rail, la pastille
// de la marque, l'assiette vide de la 404, les ronds du pied.
//   rotation (degrés) = sens × (progression du défilement × 180 × k)  (la page tourne avec le visiteur)
//                     + repos × 6 °/s × t                              (l'assiette du hero : 1 tour par minute)
//                     + pointeur × 10 × k                              (la table réagit avant le défilement)
// Marquage : data-tourne="k" (k peut être négatif), data-repos (rotation lente au repos).
// Seuls les éléments visibles sont écrits (IntersectionObserver), une seule horloge : gsap.ticker.
// Signature : chaque photo ronde s'ouvre par un cercle (clip-path circle) ; celle du hero s'ouvre
// en tournant, dans l'intro de la page (premier frame).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, onScroll, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

type Cible = { el: HTMLElement; k: number; repos: boolean; set: (v: number) => void };
let cibles: Cible[] = [];
const visibles = new Set<Cible>();
let progression = 0;

function appliquer() {
  for (const c of visibles) {
    const deg = c.k * (progression * 180 + idle.x * 10) + (c.repos ? idle.t * 6 : 0);
    c.set(deg);
  }
}

export function startCercle() {
  startIdle();
  if (prefersReducedMotion()) return; // tout reste posé : repli statique dessiné
  onScroll(({ progress }) => {
    const fige = document.querySelector<HTMLElement>('[data-etat]')?.dataset.etat;
    progression = fige ? +fige : progress;
  });
  gsap.ticker.add(appliquer);

  onPage(({ intro }) => {
    // 1. Rotation pilotée, éléments visibles seulement.
    cibles = [...document.querySelectorAll<HTMLElement>('[data-tourne]')].map((el) => ({
      el, k: parseFloat(el.dataset.tourne || '1'), repos: el.hasAttribute('data-repos'),
      set: gsap.quickSetter(el, 'rotation', 'deg') as (v: number) => void,
    }));
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        const c = cibles.find((x) => x.el === e.target);
        if (!c) continue;
        if (e.isIntersecting) visibles.add(c); else visibles.delete(c);
      }
    });
    cibles.forEach((c) => io.observe(c.el));

    // 2. Signature du hero : l'assiette s'ouvre en cercle en tournant d'un quart de tour.
    const hero = document.querySelector<HTMLElement>('[data-signature]');
    if (hero) {
      intro.add(gsap.fromTo(hero,
        { clipPath: 'circle(9% at 50% 50%)', rotation: -100, scale: 0.94 },
        { clipPath: 'circle(71% at 50% 50%)', rotation: 0, scale: 1, duration: 1.5, ease: ease.out }), 0.1);
    }

    // 3. Chaque autre photo ronde s'ouvre en cercle à son entrée.
    document.querySelectorAll<HTMLElement>('[data-ouvre]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'circle(0% at 50% 50%)' }, {
        clipPath: 'circle(71% at 50% 50%)', duration: 1.3, ease: ease.out,
        delay: parseFloat(el.dataset.delay || '0'),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
    ScrollTrigger.refresh();

    return () => { io.disconnect(); visibles.clear(); cibles = []; };
  });
}
