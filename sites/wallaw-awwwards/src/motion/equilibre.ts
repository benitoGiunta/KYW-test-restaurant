// Module pilote du concept « s'équilibrer » : une seule variable, l'angle du sourire (degrés).
// Un ressort amorti la ramène vers sa cible : elle penche, dépasse un peu, puis se pose.
// Ce qui pousse la cible : la vitesse du défilement (le poids qui arrive) et le pointeur (le côté qui pèse).
// Repos : quelques secondes sans geste, le sourire fait une dernière oscillation amortie, puis s'arrête
// (moins de 5 s, WCAG 2.2.2) ; il ne repart qu'au geste suivant. Tout passe par gsap.ticker, en pause hors écran.
import { gsap } from 'gsap';
import { onPage, onScroll, prefersReducedMotion, isTouch } from '../engine';

const K = 70; // raideur du ressort
const C = 5.2; // amortissement (sous-amorti : un dépassement visible, puis l'équilibre)
const MAX = 7; // angle maximal

let angle = 0;
let vitesse = 0;
let cible = 0;
let poidsDefil = 0; // part de la cible venue du défilement, retombe d'elle-même
let poidsPointeur = 0;
let actif = false;
let pret = false; // vrai après le début de l'intro : rien ne bouge sous le rideau
let visibles = 0;
let setters: ((v: number) => void)[] = [];
let repos: gsap.core.Tween | null = null;
let dernierGeste = 0;

const borne = (v: number) => Math.max(-MAX, Math.min(MAX, v));

function tick(_t: number, dtMs: number) {
  const dt = Math.min(dtMs, 50) / 1000;
  poidsDefil *= Math.pow(0.04, dt); // le poids du défilement s'efface en ~1 s
  cible = borne(poidsDefil + poidsPointeur);
  vitesse += (-K * (angle - cible) - C * vitesse) * dt;
  angle += vitesse * dt;
  // À l'équilibre : vitesse ramenée à 0 sous un seuil, le ticker se retire (aucune dérive sans fin).
  if (Math.abs(angle - cible) < 0.01 && Math.abs(vitesse) < 0.02 && Math.abs(poidsDefil) < 0.01) {
    angle = cible; vitesse = 0; poidsDefil = 0;
    appliquer();
    dormir();
    return;
  }
  appliquer();
}

function appliquer() { setters.forEach((s) => s(angle)); }

function reveiller() {
  if (actif || !pret || !setters.length || visibles === 0 || prefersReducedMotion()) return;
  actif = true;
  gsap.ticker.add(tick);
}
function dormir() {
  if (!actif) return;
  actif = false;
  gsap.ticker.remove(tick);
}

/** Entrée de repos : une oscillation amortie qui finit à zéro, lancée après un temps sans geste. */
export function startIdle() {
  repos?.kill();
  repos = gsap.delayedCall(2.4, () => {
    if (performance.now() - dernierGeste < 2000) return;
    vitesse += 22; // une poussée, puis le ressort repose le sourire (≈ 2 s)
    reveiller();
  });
}

/** Penche le sourire d'un angle donné : le ressort fait le reste (intro, transitions). */
export function pencher(deg: number) {
  angle = deg; vitesse = 0;
  appliquer();
  reveiller();
}

function geste() {
  dernierGeste = performance.now();
  startIdle();
}

export function startEquilibre() {
  if (prefersReducedMotion()) return;

  onScroll((s) => {
    if (!setters.length) return;
    poidsDefil = borne(poidsDefil + s.velocity * 0.06);
    geste();
    reveiller();
  });

  if (!isTouch()) {
    addEventListener('pointermove', (e) => {
      if (!setters.length) return;
      // Le côté où se trouve le pointeur pèse un peu plus : ±2,5° au bord de l'écran.
      poidsPointeur = ((e.clientX / innerWidth) * 2 - 1) * 2.5;
      geste();
      reveiller();
    }, { passive: true });
  }

  onPage(({ intro }) => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-sourire]')];
    setters = els.map((el) => gsap.quickSetter(el, 'rotate', 'deg') as (v: number) => void);
    if (!els.length) return;
    // Pause hors écran : on n'écrit rien tant que le carré n'est pas visible.
    visibles = 0;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { visibles += en.isIntersecting ? 1 : -1; });
      visibles = Math.max(0, visibles);
      if (visibles === 0) dormir(); else reveiller();
    });
    els.forEach((el) => io.observe(el));
    // Signature : le sourire arrive penché, puis se met d'équilibre.
    pencher(-MAX);
    dormir();
    intro.add(() => { pret = true; dernierGeste = performance.now(); reveiller(); startIdle(); }, 0.35);
    return () => {
      io.disconnect();
      dormir();
      repos?.kill();
      setters = [];
      pret = false;
      angle = 0; vitesse = 0; poidsDefil = 0;
    };
  });
}
