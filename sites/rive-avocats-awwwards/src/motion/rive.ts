// Module pilote « D'une rive à l'autre ». Une variable : le courant (vitesse de l'eau).
// Il vient du repos (dérive constante) et du défilement (la vitesse de Lenis gonfle le courant).
// Tout ce qui porte le concept le lit : lignes d'eau [data-eau], pont des arches, rideau.
// Une seule horloge : gsap.ticker. Aucun code DOM au niveau module.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, ease, isTouch, prefersReducedMotion, setTransition } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const BASE = 0.018; // part d'une période par seconde au repos (une vague traverse en ~55 s)
const courant = { cible: BASE, v: BASE, houle: 0.82 };
type Ligne = { svg: SVGSVGElement; phase: number; visible: boolean };
let lignes: Ligne[] = [];
let tourne = false;
// La dérive de repos s’arrête après quelques secondes (WCAG 2.2.2) ; le défilement la relance.
const REPOS_MS = 3000;
let reveil = 0;

function tick(_t: number, dt: number) {
  const s = Math.min(dt, 64) / 1000;
  // Le courant revient vers la dérive de repos.
  const repos = performance.now() - reveil < REPOS_MS ? BASE : 0;
  courant.cible += (repos - courant.cible) * Math.min(1, s * 1.6);
  courant.v += (courant.cible - courant.v) * Math.min(1, s * 4);
  courant.houle += (0.82 - courant.houle) * Math.min(1, s * 1.2);
  if (!repos && Math.abs(courant.v) < 0.001) courant.v = 0;
  for (const l of lignes) {
    if (!l.visible) continue;
    l.phase = gsap.utils.wrap(0, 1, l.phase + courant.v * s);
    gsap.set(l.svg, { xPercent: -50 * l.phase, scaleY: courant.houle });
  }
}

/** Entrée de repos : la ligne d'eau dérive quand le visiteur ne fait rien. */
export function startIdle() {
  if (tourne || prefersReducedMotion()) return;
  tourne = true;
  gsap.ticker.add(tick);
}

function rideau() {
  // La rivière monte et recouvre la page, puis continue sa course et découvre la suivante.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 112 }, { yPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -112, duration: 0.85, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}

function pont(root: ParentNode) {
  const arches = root.querySelector<HTMLElement>('.arches');
  if (!arches) return;
  const piles = arches.querySelectorAll<HTMLElement>(':scope > li');
  const tablier = arches.parentElement?.querySelector<HTMLElement>('.tablier');
  const mm = gsap.matchMedia();
  // Bureau : le pont se construit pendant la traversée (tablier puis arches, scrubbés).
  mm.add('(min-width: 801px)', () => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: arches, start: 'top 95%', end: 'bottom 92%', scrub: 0.6, invalidateOnRefresh: true },
    });
    if (tablier) tl.fromTo(tablier, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, ease: 'none', duration: 1 }, 0);
    piles.forEach((li, i) => {
      tl.fromTo(li, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 0.5 }, 0.12 + i * 0.22);
    });
  });
  // Téléphone : une arche après l'autre, à l'entrée.
  mm.add('(max-width: 800px)', () => {
    piles.forEach((li) => {
      gsap.fromTo(li, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: ease.out,
        scrollTrigger: { trigger: li, start: 'top 88%', once: true },
      });
    });
  });
  return () => mm.revert();
}

export function initRive() {
  if (prefersReducedMotion()) return;
  rideau();
  // Le défilement gonfle le courant et la houle (même sens que la lecture).
  onScroll((st) => {
    const v = Math.max(-60, Math.min(60, st.velocity || 0));
    if (v) reveil = performance.now();
    courant.cible = BASE + v * 0.004;
    courant.houle = Math.max(courant.houle, 0.82 + Math.min(Math.abs(v) / 60, 1) * 0.18);
  });
  if (!isTouch()) {
  }
  onPage(() => {
    reveil = performance.now();
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        const l = lignes.find((x) => x.svg.parentElement === e.target);
        if (l) l.visible = e.isIntersecting;
      });
    });
    lignes = [...document.querySelectorAll<SVGSVGElement>('.eau svg')].map((svg, i) => ({ svg, phase: i * 0.37, visible: true }));
    lignes.forEach((l) => { gsap.set(l.svg, { transformOrigin: '50% 100%' }); io.observe(l.svg.parentElement!); });
    const finPont = pont(document);
    return () => { io.disconnect(); lignes = []; finPont?.(); };
  });
  startIdle();
}
