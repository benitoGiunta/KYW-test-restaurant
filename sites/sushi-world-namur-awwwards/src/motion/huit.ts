// Module pilote « Huit pièces » (patterns.md § 1). Une variable, la coupe, distribuée à tout ce qui porte le concept :
//   coupe = intro (0 : roll entier, 1 : coupé) × (écart de repos + défilement du hero) + passage du couteau au repos.
// Le pointeur incline la coupe (pièces décalées en escalier), l'horloge GSAP fait repasser le couteau dans
// chaque coupe l'une après l'autre, une seule fois. Rien ne bouge en mouvement réduit : repli statique CSS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

type Cible = { el: HTMLElement; pieces: HTMLElement[]; p: number; visible: boolean };
const etat = { intro: 0 };
let cibles: Cible[] = [];

const REPOS = 6;     // px : la coupe au repos (≈ --coupe, 0,4 rem)
const OUVERT = 26;   // px ajoutés quand le hero sort de l'écran
const SAUT = 34;     // px : décalage vertical alterné des pièces au défilement
const SOUFFLE = 2.4; // px : élargissement d'une coupe quand le couteau y repasse (repos)
const VITESSE = 2;   // coupes par seconde : un seul passage des sept coupes, fini en moins de 5 s

// Repos : le couteau repasse une fois dans chaque coupe (triangle de largeur 2), puis s'arrête : aucune boucle sans fin.
let debut: number | null = null;
function repasse(j: number) {
  if (!idle.actif) return 0;
  debut ??= idle.t;
  const phase = (idle.t - debut) * VITESSE - 1;
  return Math.max(0, 1 - Math.abs(phase - j)) * SOUFFLE;
}

function appliquer(c: Cible) {
  const k = etat.intro;
  const n = c.pieces.length;
  const demi = (k * (REPOS + c.p * OUVERT)) / 2;
  c.pieces.forEach((s, i) => {
    const centre = i - (n - 1) / 2;
    const g = demi + (i > 0 ? (k * repasse(i - 1)) / 2 : 0);
    const d = demi + (i < n - 1 ? (k * repasse(i)) / 2 : 0);
    const dy = k * ((i % 2 ? 1 : -1) * c.p * SAUT + idle.x * centre * 5 + idle.y * 8);
    s.style.setProperty('--eg', `${g.toFixed(2)}px`);
    s.style.setProperty('--ed', `${d.toFixed(2)}px`);
    s.style.setProperty('--dy', `${dy.toFixed(2)}px`);
  });
}

const tick = () => { for (const c of cibles) if (c.visible) appliquer(c); };

export function startHuit() {
  if (prefersReducedMotion()) return;
  onPage(({ intro }) => {
    cibles = [...document.querySelectorAll<HTMLElement>('[data-tranches]')].map((el) => ({
      el, pieces: [...el.querySelectorAll<HTMLElement>('.tranche')], p: 0, visible: el.getBoundingClientRect().top < innerHeight,
    }));
    if (!cibles.length) return;
    etat.intro = 0;
    debut = null;
    cibles.forEach(appliquer); // premier frame : le roll entier, la photo peinte
    // Intro : le couteau passe, les huit pièces se séparent (la photo n'est jamais cachée).
    intro.to(etat, { intro: 1, duration: 1.3, ease: ease.out }, 0.15);
    const triggers = cibles.flatMap((c) => [
      ScrollTrigger.create({ trigger: c.el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { c.visible = s.isActive; if (!s.isActive) appliquer(c); } }),
      ScrollTrigger.create({ trigger: c.el.closest('section') ?? c.el, start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => { c.p = s.progress; } }),
    ]);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); triggers.forEach((t) => t.kill()); cibles = []; };
  });
}
