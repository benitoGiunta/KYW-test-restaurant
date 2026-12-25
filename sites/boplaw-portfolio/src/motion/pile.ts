// Signature « Panneaux empilés » (phase 2).
// 1. Tracé des scènes à l'entrée (classe .is-trace, le dessin est en CSS : styles/motion.css).
// 2. Desktop (≥ 900 x 701) : au défilement, le panneau recouvert recule (scale 0,94) et s'assombrit (--ombre),
//    scrubé sur l'arrivée du panneau suivant. Positions calculées sur le flux (pas sur le rendu sticky).
// 3. Mobile (< 900) : chaque panneau se pose sur la pile en entrant (léger recul vers l'avant).
// 4. Clavier : un focus dans un panneau recouvert ramène ce panneau en tête de pile (tous les liens restent tabbables).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, scrollToTarget } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP = '(min-width: 900px) and (min-height: 701px)';

export function initPile() {
  onPage(() => {
    const fins: (() => void)[] = [];

    if (!prefersReducedMotion()) {
      document.querySelectorAll<HTMLElement>('.scene[data-trace="scroll"]').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 82%', once: true, onEnter: () => el.classList.add('is-trace') });
      });
    }

    const pile = document.querySelector<HTMLElement>('[data-pile]');
    if (!pile) return;
    const feuilles = gsap.utils.toArray<HTMLElement>('[data-feuille]', pile);

    // Un panneau plus haut que la fenêtre colle plus haut (top réduit) : son bas reste lisible avant recouvrement.
    const caler = () => {
      feuilles.forEach((f) => { f.style.top = ''; });
      if (!matchMedia(DESKTOP).matches) return;
      feuilles.forEach((f) => {
        const base = parseFloat(getComputedStyle(f).top) || 0;
        const pan = f.querySelector<HTMLElement>('.pan')!;
        const libre = innerHeight - pan.offsetHeight - 8;
        if (libre < base) f.style.top = `${libre}px`;
      });
    };
    caler();
    ScrollTrigger.addEventListener('refreshInit', caler);
    fins.push(() => ScrollTrigger.removeEventListener('refreshInit', caler));

    // Haut d'une feuille dans le flux du document et haut de collage (top du sticky, résolu en px).
    const haut = (i: number) => pile.getBoundingClientRect().top + scrollY + feuilles.slice(0, i).reduce((s, f) => s + f.offsetHeight, 0);
    const colle = (i: number) => parseFloat(getComputedStyle(feuilles[i]).top) || 0;

    const mm = gsap.matchMedia();
    mm.add({ bureau: DESKTOP, mobile: '(max-width: 899px)', calme: '(prefers-reduced-motion: reduce)' }, (c) => {
      const { bureau, mobile, calme } = c.conditions as Record<string, boolean>;
      if (calme) return;
      if (bureau) {
        feuilles.slice(0, -1).forEach((f, i) => {
          gsap.fromTo(f, { scale: 1, '--ombre': 0 }, {
            scale: 0.94, '--ombre': 0.5, ease: 'none', immediateRender: false,
            scrollTrigger: { start: () => haut(i + 1) - innerHeight, end: () => haut(i + 1) - colle(i + 1), scrub: 0.4, invalidateOnRefresh: true },
          });
        });
      } else if (mobile) {
        feuilles.slice(1).forEach((f) => {
          gsap.fromTo(f, { y: 40, scale: 0.97 }, {
            y: 0, scale: 1, ease: 'none', immediateRender: false,
            scrollTrigger: { trigger: f, start: 'top bottom', end: 'top 55%', scrub: 0.4 },
          });
        });
      }
    });
    fins.push(() => mm.revert());

    const auFocus = (e: FocusEvent) => {
      if (!matchMedia(DESKTOP).matches) return;
      const cible = e.target as HTMLElement;
      const f = cible.closest<HTMLElement>('[data-feuille]');
      if (!f) return;
      const r = cible.getBoundingClientRect();
      const dessus = document.elementFromPoint(r.left + Math.min(8, r.width / 2), r.top + r.height / 2);
      if (dessus && f.contains(dessus)) return;
      scrollToTarget(Math.max(0, haut(feuilles.indexOf(f)) - colle(feuilles.indexOf(f))), true);
    };
    pile.addEventListener('focusin', auFocus);
    fins.push(() => pile.removeEventListener('focusin', auFocus));

    return () => fins.forEach((fn) => fn());
  });
}
