// Module pilote « L'ombre portée ». UNE variable : l'heure du soleil `a` (0 = lever à gauche, 1 = coucher à droite).
// Elle est convertie en direction d'ombre (--sx, --sy) et en position d'astre (--a), écrites sur les seuls
// éléments porteurs visibles. Entrées : intro (le soleil tourne jusqu'à sa place), Cadran (viser une matière),
// défilement des matières, pointeur (léger), repos (dérive de 2 s, reprise à l'interaction suivante).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion, isTouch } from '../engine';

export const A0 = 0.25; // heure de repos = centre de la 2e colonne du Cadran ; tokens.css : --sx .382, --sy .317, --a .25
const PORTEURS = '.ombre, .hero__media, .cadre, .cadran-zone, .matiere__soleil, .pied__mot';
const REPOS_ATTENTE = 1.2; // s sans interaction avant la dérive
const REPOS_DUREE = 2; // s ; intro 1,6 + attente 1,2 + dérive 2 = mouvement de chargement fini sous 5 s (WCAG 2.2.2)
const REPOS_VITESSE = 0.018; // heure par seconde au départ, ramenée à 0

/** Heure → direction d'ombre : ombre opposée au soleil, longue quand il est bas. */
export function ombreDe(a: number) {
  const t = Math.PI * a;
  const bas = 1 - Math.sin(t);
  return { sx: Math.cos(t) * (0.35 + 0.65 * bas), sy: 0.2 + 0.4 * bas };
}

const soleil = { a: A0, p: 0, d: 0 }; // a : heure visée (tweenée) ; p : influence du pointeur ; d : dérive du repos
let porteurs: HTMLElement[] = [];
const visibles = new Set<HTMLElement>();
let observateur: IntersectionObserver | null = null;
let dernier = '';
let derniereInteraction = 0;
let reposDebut = -1;
let sens = 1;
let visees = 0; // nombre d'appels à viserHeure : une heure visée prime sur l'intro

function ecrire(force = false) {
  const a = Math.min(0.97, Math.max(0.03, soleil.a + soleil.p + soleil.d));
  const { sx, sy } = ombreDe(a);
  const cle = `${sx.toFixed(4)}|${sy.toFixed(4)}|${a.toFixed(4)}|${soleil.a.toFixed(4)}`;
  if (!force && cle === dernier) return;
  dernier = cle;
  const cibles = force ? porteurs : visibles;
  cibles.forEach((el) => {
    el.style.setProperty('--sx', sx.toFixed(4));
    el.style.setProperty('--sy', sy.toFixed(4));
    // L'astre du Cadran ignore pointeur et dérive : il reste calé sur l'anneau de l'heure visée.
    el.style.setProperty('--a', (el.classList.contains('cadran-zone') ? soleil.a : a).toFixed(4));
  });
}

/** Déplace le soleil vers une heure (Cadran, défilement des matières). */
export function viserHeure(a: number, duree = 1.2) {
  visees++;
  gsap.to(soleil, { a, d: 0, duration: duree, ease: ease.inOut, overwrite: 'auto' });
}

function interaction() {
  derniereInteraction = gsap.ticker.time;
  if (reposDebut >= 0) { // la dérive s'arrête et se fond dans l'heure visée
    gsap.to(soleil, { d: 0, duration: 0.8, ease: ease.out, overwrite: 'auto' });
    reposDebut = -1;
  }
}

/** Repos : après REPOS_ATTENTE s sans interaction, l'heure dérive puis ralentit jusqu'à 0 en REPOS_DUREE s. */
function startIdle() {
  derniereInteraction = gsap.ticker.time;
  reposDebut = -1;
  let fini = false;
  const tic = (time: number, dt: number) => {
    if (gsap.isTweening(soleil)) { derniereInteraction = time; ecrire(); return; }
    const calme = time - derniereInteraction;
    if (calme > REPOS_ATTENTE && visibles.size) {
      if (reposDebut < 0) { reposDebut = time; fini = false; }
      const t = time - reposDebut;
      if (t < REPOS_DUREE) {
        const a = soleil.a + soleil.d;
        if (a > 0.9) sens = -1; else if (a < 0.1) sens = 1;
        soleil.d += sens * REPOS_VITESSE * (1 - t / REPOS_DUREE) * (dt / 1000);
      } else if (!fini) fini = true; // immobile jusqu'à la prochaine interaction
    }
    ecrire();
  };
  gsap.ticker.add(tic);
  return () => gsap.ticker.remove(tic);
}

export function initOmbre() {
  if (prefersReducedMotion()) return; // ombres statiques des jetons, rien ne bouge

  const evenements = ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'] as const;
  evenements.forEach((n) => addEventListener(n, interaction, { passive: true }));

  // Pointeur fin : le soleil suit un peu la main (± 0,04 heure).
  if (!isTouch()) {
    const vers = gsap.quickTo(soleil, 'p', { duration: 1.4, ease: ease.soft });
    // Sur le Cadran, l'astre doit se poser exactement sur la matière visée : influence nulle.
    addEventListener('pointermove', (e) => vers((e.target as Element).closest?.('.cadran-zone') ? 0 : (e.clientX / innerWidth - 0.5) * 0.08), { passive: true });
    document.documentElement.addEventListener('pointerleave', () => vers(0));
  }

  let arretRepos: (() => void) | null = null;
  onPage(({ intro }) => {
    porteurs = [...document.querySelectorAll<HTMLElement>(PORTEURS)];
    visibles.clear();
    observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target as HTMLElement) : visibles.delete(e.target as HTMLElement)));
      dernier = '';
    });
    porteurs.forEach((el) => observateur!.observe(el));

    // Intro : le soleil tourne d'une heure plus basse jusqu'à sa place ; le texte reste peint (LCP).
    // Arrivée fixe (A0) : repartir de soleil.a cumulait la baisse à chaque page.
    const arrivee = A0;
    const viseesAvant = visees;
    gsap.killTweensOf(soleil, 'a');
    soleil.a = A0 - 0.16;
    soleil.d = 0;
    ecrire(true);
    // Tween créé au jeu de l'intro, hors du gsap.context de la page : le revert du changement de page ne ramène pas l'heure en arrière.
    // Position 0.01 et non 0 : un rappel à 0 ne s'exécute pas quand l'intro est jouée après une navigation.
    intro.add(() => {
      if (visees === viseesAvant) gsap.to(soleil, { a: arrivee, duration: 1.6, ease: ease.out, overwrite: 'auto' });
    }, 0.01);

    // Cadran : viser une matière déplace le soleil à son heure (survol et focus clavier).
    const liens = [...document.querySelectorAll<HTMLElement>('.cadran a')];
    const viser = (e: Event) => {
      const i = liens.indexOf(e.currentTarget as HTMLElement);
      if (i >= 0) viserHeure((i + 0.5) / liens.length);
    };
    liens.forEach((l) => { l.addEventListener('pointerenter', viser); l.addEventListener('focus', viser); });

    // Matières : chaque section qui passe au milieu de l'écran donne son heure au soleil.
    const sections = [...document.querySelectorAll<HTMLElement>('.matiere')];
    sections.forEach((s, i) => ScrollTrigger.create({
      trigger: s, start: 'top 55%', end: 'bottom 55%',
      onToggle: (st) => { if (st.isActive) viserHeure((i + 0.5) / sections.length); },
    }));

    arretRepos?.();
    arretRepos = startIdle();
    return () => {
      liens.forEach((l) => { l.removeEventListener('pointerenter', viser); l.removeEventListener('focus', viser); });
      observateur?.disconnect();
      observateur = null;
      if (soleil.a < arrivee && gsap.isTweening(soleil)) { gsap.killTweensOf(soleil, 'a'); soleil.a = arrivee; }
    };
  });
}
