// Module pilote du concept « le trait du B ».
// Une seule variable, --trait (0 à 100 %), posée sur chaque .coupe : au-dessus du trait, blanc sur bleu ;
// au-dessous, bleu sur blanc. Elle est la somme de quatre apports, écrite par gsap.ticker seulement
// pour les coupes visibles :
//   intro   le trait descend du haut (100 %) jusqu'au milieu (50 %) à l'arrivée sur la page ;
//   scroll  coupe de tête : le bleu avale le nom quand on le quitte ; coupe du pied : le trait descend jusqu'au milieu ;
//   main    le pointeur pousse le trait vers lui (pointeur fin seulement) ;
//   repos   une seule respiration de 2,5 s après 2,4 s sans interaction, immobile avant 5 s (WCAG 2.2.2).
// Mouvement réduit : rien n'est posé, --trait garde sa valeur statique (50 %).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

type Coupe = { el: HTMLElement; intro: number; scroll: number; main: number; mainCible: number; repos: number; vu: boolean; ecrit: number };

const coupes: Coupe[] = [];
let idleCall: gsap.core.Tween | null = null;
let respiration: gsap.core.Tween | null = null;

function tick() {
  for (const c of coupes) {
    if (!c.vu) continue;
    c.main += (c.mainCible - c.main) * 0.12;
    if (Math.abs(c.mainCible - c.main) < 0.01) c.main = c.mainCible;
    const v = Math.round(gsap.utils.clamp(0, 100, 50 + c.intro + c.scroll + c.main + c.repos) * 100) / 100;
    if (v !== c.ecrit) { c.ecrit = v; c.el.style.setProperty('--trait', `${v}%`); }
  }
}

/** Repos : après 2,4 s sans interaction, la coupe de tête visible respire une fois (2,5 s), puis s'arrête. */
export function startIdle() {
  const relancer = () => {
    respiration?.kill();
    coupes.forEach((c) => { c.repos = 0; });
    idleCall?.kill();
    idleCall = gsap.delayedCall(2.4, () => {
      const c = coupes.find((x) => x.vu && x.el.dataset.coupe === 'tete');
      if (!c) return;
      respiration = gsap.to(c, { repos: -6, duration: 1.25, ease: 'sine.inOut', yoyo: true, repeat: 1 });
    });
  };
  const evts = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
  evts.forEach((t) => addEventListener(t, relancer, { passive: true }));
  relancer();
  return () => {
    evts.forEach((t) => removeEventListener(t, relancer));
    idleCall?.kill();
    respiration?.kill();
  };
}

export function initTrait() {
  if (prefersReducedMotion()) return;
  gsap.ticker.add(tick);

  onPage(({ intro }) => {
    coupes.length = 0;
    const els = [...document.querySelectorAll<HTMLElement>('.coupe')];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const c = coupes.find((x) => x.el === e.target);
      if (c) c.vu = e.isIntersecting;
    }));
    const offs: (() => void)[] = [];

    els.forEach((el, i) => {
      const role = el.closest('.pied') ? 'pied' : i === 0 ? 'tete' : 'autre';
      el.dataset.coupe = role;
      const c: Coupe = { el, intro: role === 'tete' ? 50 : 0, scroll: 0, main: 0, mainCible: 0, repos: 0, vu: false, ecrit: -1 };
      coupes.push(c);
      io.observe(el);

      if (role === 'tete') {
        // Entrée : le trait tombe sur le nom (0,9 s), joué avec l'intro de la page.
        const t = gsap.to(c, { intro: 0, duration: 0.9, ease: ease.out, paused: true });
        intro.add(() => { t.play(); }, 0);
        ScrollTrigger.create({ trigger: el, start: 0, end: 'bottom top', invalidateOnRefresh: true, onUpdate: (s) => { c.scroll = s.progress * 50; } });
      } else if (role === 'pied') {
        ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom bottom', invalidateOnRefresh: true,
          onRefresh: (s) => { c.scroll = -(1 - s.progress) * 50; }, onUpdate: (s) => { c.scroll = -(1 - s.progress) * 50; } });
      }

      if (!isTouch()) {
        const bouge = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          c.mainCible = gsap.utils.clamp(-14, 14, ((e.clientY - r.top) / r.height - 0.5) * 28);
        };
        const sort = () => { c.mainCible = 0; };
        el.addEventListener('pointermove', bouge, { passive: true });
        el.addEventListener('pointerleave', sort);
        offs.push(() => { el.removeEventListener('pointermove', bouge); el.removeEventListener('pointerleave', sort); });
      }
    });

    return () => {
      io.disconnect();
      offs.forEach((f) => f());
      coupes.forEach((c) => c.el.style.removeProperty('--trait'));
      coupes.length = 0;
    };
  });

  startIdle();
}
