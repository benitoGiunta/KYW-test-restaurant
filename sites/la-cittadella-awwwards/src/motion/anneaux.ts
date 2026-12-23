// Module pilote « Les anneaux » (patterns.md § 1). Une variable, le rayonnement p (0 à 1) de chaque disque,
// distribuée à tout ce qui porte le concept : tracé des anneaux 1, 2, 3 du four vers l'extérieur, pastilles
// qui s'allument, zones de livraison du texte voisin qui s'allument au passage de leur anneau.
// Le tracé passe par un masque par anneau (les anneaux gardent un trait non mis à l'échelle). p vient de l'intro (disque du hero, 404) ou du scroll (zones, pied). Repos : l'anneau 3 (pointillés)
// tourne en 120 s, la pizza dérive de quelques degrés ; le pointeur penche les deux. Une seule horloge :
// gsap.ticker. Mouvement réduit : rien ne s'exécute, les anneaux restent dessinés (CSS).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, ease } from '../engine';
import { idle, startIdle } from './idle';

type Disque = {
  el: HTMLElement;
  traces: SVGCircleElement[]; // anneau 1, anneau 2, masque de l'anneau 3
  r3: SVGCircleElement | null;
  pastilles: SVGGElement[];
  zones: HTMLElement[];
  tour: HTMLElement | null;
  mode: 'intro' | 'scroll';
  s: { p: number };
  visible: boolean;
};

const DUREE = 0.9; // s par anneau (DESIGN.md)
const DECALAGE = 0.12; // s entre deux anneaux
const TOTAL = DUREE + 2 * DECALAGE;
const TOUR = 120; // s par tour de l'anneau 3
const clamp = gsap.utils.clamp(0, 1);
const courbe = { intro: gsap.parseEase(ease.out), scroll: gsap.parseEase('sine.inOut') };
const seg = { intro: { s: DECALAGE / TOTAL, d: DUREE / TOTAL }, scroll: { s: 0.3, d: 0.4 } };

let disques: Disque[] = [];

function apply(d: Disque) {
  const { s, d: dd } = seg[d.mode];
  for (let i = 0; i < 3; i++) {
    const r = courbe[d.mode](clamp((d.s.p - i * s) / dd));
    const t = d.traces[i];
    if (t) t.style.strokeDashoffset = String(1 - r);
    const pa = d.pastilles[i];
    if (pa) pa.style.opacity = String(clamp((r - 0.8) / 0.2));
    d.zones[i]?.classList.toggle('is-lit', r > 0.98);
  }
}

// Dérive de repos bornée : elle ralentit puis s'arrête après REPOS secondes ; seul le pointeur la relance.
const REPOS = 4.5;

function tick() {
  const t = Math.min(idle.t, REPOS);
  const derive = t - (t * t) / (2 * REPOS);
  const base = (derive / TOUR) * 360;
  for (const d of disques) {
    if (!d.visible) continue;
    d.r3?.setAttribute('transform', `rotate(${(-90 + base + idle.x * 18).toFixed(2)} 50 50)`);
    if (d.tour) d.tour.style.rotate = `${(idle.x * 7 + Math.sin(derive * 0.7) * 2.5).toFixed(2)}deg`;
  }
}

export function startAnneaux() {
  if (prefersReducedMotion()) return;
  startIdle();
  gsap.ticker.add(tick);
  onPage(({ intro }) => {
    disques = [...document.querySelectorAll<HTMLElement>('[data-rayonne]')].map((el) => {
      const svg = el.querySelector('svg')!;
      const zones = [...(el.closest('section')?.querySelectorAll<HTMLElement>('.zone') ?? [])];
      const d: Disque = {
        el,
        traces: [...svg.querySelectorAll<SVGCircleElement>('.anneau-trace')],
        r3: svg.querySelector('.anneau--3'),
        pastilles: [...svg.querySelectorAll<SVGGElement>('.pastille')],
        zones,
        tour: el.querySelector<HTMLElement>('.disque__tour'),
        mode: el.dataset.rayonne === 'scroll' ? 'scroll' : 'intro',
        s: { p: 0 },
        visible: ScrollTrigger.isInViewport(el),
      };
      el.classList.add('is-pilote');
      apply(d);
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => { d.visible = st.isActive; } });
      if (d.mode === 'intro') {
        intro.to(d.s, { p: 1, duration: TOTAL, ease: 'none', onUpdate: () => apply(d) }, 0.15);
      } else {
        const pied = el.closest<HTMLElement>('.pied');
        gsap.to(d.s, {
          p: 1, ease: 'none', onUpdate: () => apply(d),
          scrollTrigger: pied
            ? { trigger: pied, start: 'top 85%', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true }
            : { trigger: el, start: 'top 80%', end: 'center 62%', scrub: 0.6, invalidateOnRefresh: true },
        });
      }
      return d;
    });
    return () => { disques = []; };
  });
}
