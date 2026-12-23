// Module pilote « La broche » (patterns.md § 1). Une variable : le tour de la broche.
//   tour = progression du scroll de la page (un tour complet du haut au bas)
//        + rotation de repos (30 degrés par seconde, la broche tourne sur le feu)
//        + vitesse du scroll (la broche s'emballe quand on défile vite)
//        + pointeur (±10 degrés, la broche réagit avant le premier scroll).
// Ce tour est distribué à tout ce qui porte le concept : les nœuds en losange de chaque pièce (--rot),
// le nœud du rideau de transition. La pique se trace au scroll (--trace, scrub) et les pièces s'enfilent
// (translation latérale vers l'axe). En mouvement réduit : rien ne s'enregistre, la pique est entière,
// les nœuds immobiles à 45 degrés, tout le contenu visible (CSS par défaut).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { onPage, onScroll, ease, isMobile, prefersReducedMotion, setTransition } from '../engine';
import { idle } from './idle';
import { fermerMenu } from './menu';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Éléments enfilés : chaque bloc arrive de son côté de la pique et se cale contre l'axe.
export const ENFILE = '.piece__in > .corps, .piece__in > .annexe, .index__nom, .index__info, .chiffres > div';

let progress = 0;
let vitesse = 0;
let spin = 0;
const visibles = new Set<HTMLElement>();

function tour() {
  return progress * 360 + spin + idle.x * 20;
}

function apply() {
  const rot = `${tour().toFixed(2)}deg`;
  visibles.forEach((el) => el.style.setProperty('--rot', rot));
}

let age = 0;

function tick(_t: number, dt: number) {
  const s = Math.min(dt, 64) / 1000;
  age += s;
  // La rotation de repos s'éteint en moins de 5 s ; ensuite seul le défilement la relance.
  spin += s * (30 * Math.max(0, 1 - age / 4.5) + Math.min(Math.abs(vitesse), 60) * 4);
  vitesse *= 0.92;
  apply();
}

/** Abscisse de la pique, lue sur le pseudo-élément (50 % au bureau, bord gauche au téléphone). */
function axeX() {
  const p = document.querySelector('.piece');
  const left = p ? parseFloat(getComputedStyle(p, '::after').left) : NaN;
  return Number.isFinite(left) ? left : document.documentElement.clientWidth / 2;
}

function enfiler(root: ParentNode) {
  const ax = axeX();
  const d = isMobile() ? 28 : 56;
  root.querySelectorAll<HTMLElement>(ENFILE).forEach((el) => {
    const r = el.getBoundingClientRect();
    const dir = r.left + r.width / 2 < ax ? -1 : 1;
    gsap.fromTo(el, { autoAlpha: 0, x: dir * d }, {
      autoAlpha: 1, x: 0, duration: 1.1, ease: ease.out, clearProps: 'transform',
      delay: el.matches('.annexe, .index__info') ? 0.08 : 0,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  // Le média s'ouvre depuis la pique.
  root.querySelectorAll<HTMLElement>('.bandeau').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0% 50% 0% 50%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: ease.out, clearProps: 'clipPath',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
}

/** La pique se trace au scroll : chaque pièce porte --trace (0 à 1), lu par .piece::after (scale). */
function tracer(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.piece').forEach((el) => {
    gsap.fromTo(el, { '--trace': 0 }, {
      '--trace': 1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 75%', scrub: 0.6, invalidateOnRefresh: true },
    });
  });
  // Repos : seuls les nœuds à l'écran tournent (pause hors écran).
  root.querySelectorAll<HTMLElement>('.piece, .hero').forEach((el) => {
    ScrollTrigger.create({
      trigger: el, start: 'top bottom', end: 'bottom top',
      onToggle: (s) => { s.isActive ? visibles.add(el) : visibles.delete(el); },
    });
  });
}

/** Compteur sur les chiffres vrais de la carte (entiers seulement ; le texte final reste dans le DOM). */
function compter(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.chiffre').forEach((el) => {
    const n = el.firstChild;
    if (!n || n.nodeType !== 3 || !/^\d+$/.test(n.textContent!.trim())) return;
    const fin = +n.textContent!.trim();
    const o = { v: 0 };
    gsap.to(o, {
      v: fin, duration: 1.2, ease: ease.out, snap: { v: 1 },
      onUpdate: () => { n.textContent = String(o.v); },
      onComplete: () => { n.textContent = String(fin); },
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
    n.textContent = '0';
  });
}

/** Signature d'entrée : la pique perce le hero de haut en bas, puis les lettres de « Méchoui »
 *  s'enfilent de part et d'autre de l'axe et se calent dessus. Premier frame = le poster. */
function heroIntro(intro: gsap.core.Timeline) {
  const hero = document.querySelector<HTMLElement>('.hero');
  const h1 = hero?.querySelector<HTMLElement>('.hero__titre');
  if (!hero || !h1) return;
  const ax = axeX();
  const split = SplitText.create(h1, { type: 'chars', charsClass: 'lettre', aria: 'none' }); // nom accessible : aria-label du h1
  gsap.set(h1, { visibility: 'visible' });
  const tl = gsap.timeline();
  tl.fromTo(hero, { '--trace': 0 }, { '--trace': 1, duration: 0.9, ease: ease.inOut }, 0);
  split.chars.forEach((c, i) => {
    const r = c.getBoundingClientRect();
    const dist = r.left + r.width / 2 - ax;
    tl.fromTo(c, { autoAlpha: 0, x: Math.sign(dist || 1) * Math.min(160, 40 + Math.abs(dist) * 0.25) },
      { autoAlpha: 1, x: 0, duration: 1.1, ease: ease.out }, 0.35 + i * 0.04);
  });
  intro.add(tl, 0);
}

export function startBroche() {
  // Rideau : la pique s'élargit jusqu'à couvrir l'écran (sortie), puis se resserre sur l'axe (entrée).
  setTransition({
    leave: (c) => {
      fermerMenu();
      const panel = c.querySelector('.curtain__panel');
      const noeud = c.querySelector('.curtain__noeud');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { '--ouvre': 0 }, { '--ouvre': 1, duration: 0.8, ease: ease.inOut }, 0)
        .fromTo(noeud, { xPercent: -50, yPercent: -50, rotation: 45 + tour(), scale: 0.4 }, { rotation: 225 + tour(), scale: 1, duration: 0.8, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const noeud = c.querySelector('.curtain__noeud');
      return gsap.timeline()
        .to(noeud, { rotation: '+=180', scale: 0.4, duration: 0.8, ease: ease.inOut }, 0)
        .to(panel, { '--ouvre': 0, duration: 0.8, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });

  if (prefersReducedMotion()) return; // repli statique dessiné : CSS par défaut

  onScroll(({ progress: p, velocity }) => { progress = p; vitesse = velocity; });

  onPage(({ intro }) => {
    age = 0;
    heroIntro(intro);
    enfiler(document);
    tracer(document);
    compter(document);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      visibles.clear();
    };
  });
}
