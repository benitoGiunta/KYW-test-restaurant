// Module pilote « Au confluent ». Une variable : le débit du courant.
// Au repos, le courant coule lentement (filet le long de la rive de l'en-tête, tirets le long des brins) ;
// le défilement et le pointeur gonflent le débit, qui retombe ensuite. Une seule horloge : gsap.ticker.
// Le tracé des faisceaux (--trace 0 → 1) suit l'entrée dans l'écran ou le défilement (pied).
// Mouvement réduit : rien ne coule, tout est tracé (CSS par défaut).
import { gsap } from 'gsap';
import { ease, onPage, onScroll, prefersReducedMotion } from '../engine';

const REPOS = 1; // débit au repos
const MAX = 7;
let debit = REPOS;
let cible = REPOS;
let rive = 0; // position du filet de l'en-tête (px), gardée d'une page à l'autre
let flux = 0; // décalage des tirets le long des brins (unités de pathLength)
let started = false;
const vivants = new Set<Element>(); // porteurs visibles à l'écran

type Porteurs = { head: HTMLElement | null; lits: SVGSVGElement[] };
const p: Porteurs = { head: null, lits: [] };

function tick(_time: number, dt: number) {
  if (prefersReducedMotion() || !vivants.size) return;
  const s = Math.min(dt, 100) / 1000;
  cible += (REPOS - cible) * Math.min(1, s * 1.2);
  debit += (cible - debit) * Math.min(1, s * 5);
  if (p.head && vivants.has(p.head)) {
    rive = gsap.utils.wrap(-200, innerWidth + 40, rive + 95 * debit * s);
    p.head.style.setProperty('--courant', `${rive.toFixed(1)}px`);
  }
  flux = gsap.utils.wrap(0, 0.25, flux - 0.045 * debit * s);
  p.lits.forEach((l) => { if (vivants.has(l)) l.style.setProperty('--flux', flux.toFixed(4)); });
}

/** Entrée de repos : branche l'horloge, le pointeur et le défilement sur le débit (une fois). */
export function startIdle() {
  if (started) return;
  started = true;
  addEventListener('pointermove', (e) => {
    cible = Math.min(MAX, cible + Math.hypot(e.movementX, e.movementY) * 0.012);
  }, { passive: true });
  onScroll((st) => { cible = Math.min(MAX, Math.max(cible, REPOS + Math.abs(st.velocity) * 0.12)); });
  gsap.ticker.add(tick);
}

export function initConfluent() {
  startIdle();
  onPage(() => {
    if (prefersReducedMotion()) return;
    p.head = document.querySelector<HTMLElement>('.head');
    p.lits = [...document.querySelectorAll<SVGSVGElement>('[data-lit]')];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? vivants.add(en.target) : vivants.delete(en.target)));
    });
    if (p.head) io.observe(p.head);
    p.lits.forEach((l) => {
      io.observe(l);
      if (l.dataset.lit === 'scrub') {
        gsap.to(l, { '--trace': 1, ease: 'none', scrollTrigger: { trigger: l, start: 'top 95%', end: 'clamp(bottom 62%)', scrub: 0.6 } });
      } else {
        gsap.to(l, { '--trace': 1, duration: 1.8, ease: ease.inOut, scrollTrigger: { trigger: l, start: 'top 92%', once: true } });
      }
    });
    return () => { io.disconnect(); vivants.clear(); p.head = null; p.lits = []; };
  });
}
