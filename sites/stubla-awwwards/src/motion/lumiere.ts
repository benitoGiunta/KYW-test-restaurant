// Module pilote « lumière rasante » : une seule variable, la direction de la lumière (--lx, --ly sur
// <html>), distribuée à tout ce qui porte le concept (ombres des moulures, médaillons, reflet de la
// frise de plâtre). Sources : pointeur (la lumière vient de la main), défilement (au téléphone, la
// lumière traverse le mur pendant la lecture), intro de chaque page (balayage de droite à gauche),
// repos (dérive lente qui s'éteint en moins de 5 s, WCAG 2.2.2, et repart à l'interaction suivante).
// Une seule horloge : gsap.ticker. Aucun code DOM au niveau module. Mouvement réduit : rien ne bouge,
// la lumière reste en haut à gauche (valeur CSS).
import { gsap } from 'gsap';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion, scrollState } from '../engine';

const REPOS_S = 4.5;      // durée de la dérive de repos après la dernière interaction (< 5 s)
const AMPLITUDE = 0.38;   // amplitude de la dérive, en unité de direction

const L = { x: -1, y: -1 };            // direction écrite
const B = { x: 1, actif: false };      // balayage d'intro (tween GSAP)
const P = { x: -1, y: -1, vu: false }; // pointeur normalisé
let derniere = 0;
let phase = 0;
let ecrit = { x: NaN, y: NaN };
let pret = false;

/** Entrée de repos : relance la dérive (appelée au chargement et après chaque interaction). */
export function startIdle() { derniere = performance.now(); }

function tick(_t: number, dt: number) {
  if (document.hidden) return; // en pause hors écran
  const p = scrollState().progress || 0;
  // Cible : le pointeur au bureau, le défilement au toucher.
  let tx = P.vu ? P.x * 0.85 - 0.15 : -1 + 1.4 * p;
  let ty = P.vu ? -1 + 0.6 * ((P.y + 1) / 2) : -1 + 0.45 * p;
  // Repos : dérive circulaire dont l'amplitude décroît jusqu'à 0 (vitesse nulle sous le seuil).
  const age = (performance.now() - derniere) / 1000;
  const a = age < REPOS_S ? AMPLITUDE * (1 - age / REPOS_S) : 0;
  if (a > 0.004) {
    phase += (dt / 1000) * 1.1;
    tx += a * Math.sin(phase);
    ty += a * 0.45 * (1 - Math.cos(phase));
  }
  if (B.actif) tx = B.x;
  const k = B.actif ? 1 : 1 - Math.pow(0.9, dt / 16.67);
  L.x += (tx - L.x) * k;
  L.y += (Math.min(-0.2, ty) - L.y) * k;
  if (Math.abs(L.x - ecrit.x) < 0.002 && Math.abs(L.y - ecrit.y) < 0.002) return; // posé : rien n'est repeint
  const h = document.documentElement.style;
  h.setProperty('--lx', L.x.toFixed(3));
  h.setProperty('--ly', L.y.toFixed(3));
  ecrit = { x: L.x, y: L.y };
}

export function initLumiere() {
  if (pret || prefersReducedMotion()) return;
  pret = true;
  const interaction = () => startIdle();
  if (!isTouch()) {
    addEventListener('pointermove', (e) => {
      P.x = (e.clientX / innerWidth) * 2 - 1;
      P.y = (e.clientY / innerHeight) * 2 - 1;
      P.vu = true;
      interaction();
    }, { passive: true });
  }
  addEventListener('keydown', interaction, { passive: true });
  addEventListener('touchstart', interaction, { passive: true });
  onScroll(interaction);
  gsap.ticker.add(tick);

  // Chaque arrivée de page : la lumière rase le mur de droite à gauche (moment signature).
  onPage(({ intro }) => {
    ecrit = { x: NaN, y: NaN }; // le routeur a remplacé le style de <html>
    B.actif = true;
    B.x = 1;
    L.x = 1;
    const t = gsap.to(B, {
      x: P.vu ? P.x * 0.85 - 0.15 : -1, duration: 1.6, ease: ease.inOut, paused: true,
      // Après le balayage (1,6 s), la dérive est écourtée : mouvement automatique sous 5 s au total.
      onComplete: () => { B.actif = false; L.x = B.x; derniere = performance.now() - 1800; },
    });
    intro.add(() => t.play(), 0);
    return () => { t.kill(); B.actif = false; };
  });
}
