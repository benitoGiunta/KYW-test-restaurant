// Pilote du concept « Tableau des temps » (patterns.md § 1). Une variable : le tour, c’est-à-dire la
// progression de lecture de la page (0 = ligne de départ, 1 = la boucle se ferme sur la ligne).
// Elle est distribuée au mini-circuit de l’en-tête (trace rouge + point) et au chrono qui annonce
// le secteur. Sur le grand circuit du hero, le point boucle un seul tour à l’arrivée sur la page
// puis s’arrête sur la ligne (mouvement fini en moins de 5 s).
// Une page peut épingler son état : data-state="hors" (404) sort le point de la piste.
import { gsap } from 'gsap';
import { onPage, onScroll, prefersReducedMotion, ease } from '../engine';

type Piste = { svg: SVGSVGElement; piste: SVGPathElement; trace: SVGPathElement; point: SVGCircleElement; len: number };
const TOUR_S = 3.4;
const TRAINEE = 0.14;
let minis: Piste[] = [];
let chrono: HTMLElement | null = null;
let current = 0;

function lire(svg: SVGSVGElement): Piste | null {
  const piste = svg.querySelector<SVGPathElement>('.circuit__piste');
  const trace = svg.querySelector<SVGPathElement>('.circuit__trace');
  const point = svg.querySelector<SVGCircleElement>('.circuit__point');
  if (!piste || !trace || !point) return null;
  return { svg, piste, trace, point, len: piste.getTotalLength() };
}

function placer(p: Piste, q: number) {
  if (!Number.isFinite(q)) q = 0;
  const s = ((q % 1) + 1) % 1;
  const pt = p.piste.getPointAtLength(s * p.len);
  p.point.setAttribute('cx', pt.x.toFixed(2));
  p.point.setAttribute('cy', pt.y.toFixed(2));
}

const epingle = () => document.querySelector<HTMLElement>('[data-state]')?.dataset.state ?? null;
const secteur = (q: number) => (q >= 0.995 ? 'Tour bouclé' : `Secteur ${Math.min(3, Math.floor(q * 3) + 1)}`);

function apply(q: number) {
  const hors = epingle() === 'hors';
  for (const m of minis) {
    m.trace.style.strokeDashoffset = String(1 - (hors ? 0 : q));
    m.svg.toggleAttribute('data-hors', hors);
    placer(m, hors ? 0 : q);
  }
  const t = hors ? 'Hors piste' : secteur(q);
  if (chrono && chrono.textContent !== t) chrono.textContent = t;
}

// Grand circuit du hero : un seul tour, qui se termine sur la ligne de départ.
function grandTour(svg: SVGSVGElement, intro: gsap.core.Timeline) {
  const p = lire(svg);
  if (!p) return;
  if (prefersReducedMotion()) { placer(p, 0); return; }
  intro.fromTo(p.piste, { strokeDasharray: p.len, strokeDashoffset: p.len }, { strokeDashoffset: 0, duration: 1.6, ease: ease.out, clearProps: 'strokeDasharray,strokeDashoffset' }, 0.2);
  intro.from(p.point, { opacity: 0, duration: 0.4, ease: ease.soft }, 1.2);
  const tour = { q: 0 };
  intro.to(tour, {
    q: 1, duration: TOUR_S, ease: ease.inOut,
    onUpdate: () => { p.trace.style.strokeDashoffset = String(TRAINEE - tour.q); placer(p, tour.q); },
  }, 1.4);
}

export function startTour() {
  onScroll(({ progress }) => { current = Number.isFinite(progress) ? progress : 0; if (minis.length) apply(current); });
  onPage(({ intro }) => {
    minis = [...document.querySelectorAll<SVGSVGElement>('[data-tour="mini"]')].map(lire).filter((m): m is Piste => !!m);
    chrono = document.querySelector<HTMLElement>('[data-chrono]');
    apply((current = 0));
    document.querySelectorAll<SVGSVGElement>('[data-tour="grand"]').forEach((svg) => grandTour(svg, intro));
    return () => { minis = []; chrono = null; };
  });
}
