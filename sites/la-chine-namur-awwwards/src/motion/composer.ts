// Module pilote « Composer » : une seule variable, l'angle du cadran (degrés), distribuée à tout ce
// qui porte le concept : le cadran du hero, l'anneau du sceau « moins 10 % ». Entrées : le temps
// (repos, startIdle), le pointeur (ou la vitesse de défilement au toucher) et l'élan donné par chaque
// numéro composé (compteur). Le compteur fait rouler les chiffres en colonnes masquées jusqu'au
// numéro réel (n° 75, téléphone, 404, chiffres de l'histoire) ; le texte réel reste dans le DOM.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const VITESSE = 5; // degrés par seconde au repos (mesuré pour idleMotion, voir DESIGN.md)
const REPOS_MS = 4800; // le disque tourne au repos puis s’arrête (pas de boucle de plus de 5 s)
let repos = 0;
const etat = { angle: 0, elan: 0, x: 0, vise: 0 };
let cibles: HTMLElement[] = [];
const visibles = new Set<HTMLElement>();
let actif = false;

function appliquer() {
  const a = etat.angle + etat.elan + etat.x * 24;
  visibles.forEach((el) => el.style.setProperty('--cadran', `${a.toFixed(2)}deg`));
}

function tic(_t: number, dt: number) {
  const r = gsap.ticker.deltaRatio();
  if (repos < REPOS_MS) {
    etat.angle = (etat.angle + (VITESSE * dt) / 1000) % 360;
    repos += dt;
  }
  if (isTouch()) etat.vise *= Math.pow(0.9, r);
  etat.x += (etat.vise - etat.x) * (1 - Math.pow(0.94, r));
  appliquer();
}

function majTicker() {
  const doit = visibles.size > 0;
  if (doit && !actif) gsap.ticker.add(tic);
  if (!doit && actif) gsap.ticker.remove(tic);
  actif = doit;
}

/** Élan du cadran : chaque numéro composé fait avancer le disque, comme un cadran qu'on relâche. */
export function composer(deg = 90) {
  if (prefersReducedMotion()) return;
  gsap.to(etat, { elan: `+=${deg}`, duration: 1.4, ease: ease.out, onUpdate: appliquer });
}

/** Entrée de repos : appelée une fois depuis setupMotion. À zéro en mouvement réduit. */
export function startIdle() {
  if (prefersReducedMotion()) return;
  if (isTouch()) onScroll(({ velocity }) => { etat.vise = gsap.utils.clamp(-1, 1, velocity / 30); });
  else addEventListener('pointermove', (e) => { etat.vise = e.clientX / innerWidth - 0.5; }, { passive: true });

  onPage(() => {
    cibles = [...document.querySelectorAll<HTMLElement>('[data-cadran]')];
    repos = 0;
    if (!cibles.length) return;
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target as HTMLElement) : visibles.delete(e.target as HTMLElement)));
      majTicker();
    });
    cibles.forEach((c) => io.observe(c));
    return () => { io.disconnect(); visibles.clear(); cibles = []; majTicker(); };
  });
}

// ---------------------------------------------------------------- compteur
// <x data-compte> : chaque chiffre devient une colonne masquée (pile 0..9 puis 0..d), le chiffre
// final reste dans le flux (invisible) pour fixer la largeur : aucun élargissement du numéro.
// data-intro : joue avec l'intro de page ; sinon au défilement (une fois). Un lien re-compose au survol.
function construire(el: HTMLElement) {
  const texte = el.textContent || '';
  const cache = el.getAttribute('aria-hidden') === 'true';
  const vue = document.createElement('span');
  vue.className = 'cpt';
  vue.setAttribute('aria-hidden', 'true');
  const piles: { pile: HTMLElement; fin: number; n: number }[] = [];
  for (const ch of texte) {
    if (!/\d/.test(ch)) { vue.append(ch); continue; }
    const d = +ch;
    const col = document.createElement('span');
    col.className = 'cpt__col';
    const fin = document.createElement('span');
    fin.className = 'cpt__fin';
    fin.textContent = ch;
    const pile = document.createElement('span');
    pile.className = 'cpt__pile';
    const chiffres = [...Array(10).keys(), ...Array(d + 1).keys()];
    pile.innerHTML = chiffres.map((c) => `<span>${c}</span>`).join('');
    col.append(fin, pile);
    vue.append(col);
    piles.push({ pile, fin: 10 + d, n: chiffres.length });
  }
  el.textContent = '';
  if (!cache) {
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = texte;
    el.append(sr);
  }
  el.append(vue);
  const pct = (i: number, n: number) => (-100 * i) / n;
  piles.forEach(({ pile, n }) => gsap.set(pile, { yPercent: pct(0, n) }));
  const rouler = (depuis?: (p: { fin: number }) => number) => {
    const tl = gsap.timeline();
    piles.forEach((p, i) => {
      if (depuis) gsap.set(p.pile, { yPercent: pct(depuis(p), p.n) });
      tl.to(p.pile, { yPercent: pct(p.fin, p.n), duration: 1.3, ease: ease.out }, i * 0.07);
    });
    tl.call(() => composer(), [], 0);
    return tl;
  };
  return { texte, rouler };
}

export function startCompteur() {
  if (prefersReducedMotion()) return; // texte réel, immobile
  onPage(({ intro }) => {
    const restaurer: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-compte]').forEach((el) => {
      const { texte, rouler } = construire(el);
      restaurer.push(() => { el.textContent = texte; });
      if (el.hasAttribute('data-intro')) intro.add(rouler(), parseFloat(el.dataset.delay || '0.35'));
      else ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => rouler() });
      if (el.matches('a') && !isTouch()) {
        let tl: gsap.core.Timeline | null = null;
        const survol = () => { if (!tl?.isActive()) tl = rouler((p) => p.fin - 10); };
        el.addEventListener('pointerenter', survol);
        restaurer.push(() => el.removeEventListener('pointerenter', survol));
      }
    });
    return () => restaurer.forEach((f) => f());
  });
}
