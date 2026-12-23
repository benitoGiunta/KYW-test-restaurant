// Module pilote « Dites un chiffre » (patterns.md § 1).
// Une variable : le numéro de carte courant (index 0 à N-1 dans la carte réelle, 1 à 53a).
// Sources : progression du défilement (la page se lit comme la carte), pointeur (±1 numéro),
// repos (le bloc du serveur feuillette la carte, un numéro toutes les 1,5 s), et survol ou focus
// d'un rang (le serveur note votre numéro). Sorties : le ticket de l'en-tête (numéro + nom),
// la variable --rang sur <html> (filet de progression du ticket).
import { gsap } from 'gsap';
import { onPage, onScroll, ease, prefersReducedMotion } from '../engine';
import { categories } from '../data/site';
import { idle } from './idle';

const plats = categories.flatMap((c) => c.plats);
const N = plats.length;
const PAS = 1.5; // secondes entre deux numéros au repos
const FIN = 4.9; // le feuilletage s’arrête avant 5 s après l’arrivée sur la page (pas de boucle sans fin)
let debut = 0;

let progres = 0; // dernière progression du défilement
let note: number | null = null; // rang survolé ou focalisé
let affiche = -1;
let num: HTMLElement | null = null;
let nom: HTMLElement | null = null;

const indexDe = (n: string) => plats.findIndex((p) => p.num === n);

function ecrire(i: number) {
  if (i === affiche || !num || !nom) return;
  const sens = i > affiche ? 1 : -1;
  affiche = i;
  num.textContent = plats[i].num;
  nom.textContent = plats[i].nom;
  document.documentElement.style.setProperty('--rang', String(i / (N - 1)));
  if (prefersReducedMotion()) return;
  gsap.fromTo(num, { yPercent: 100 * sens }, { yPercent: 0, duration: 0.35, ease: ease.soft, overwrite: true });
  gsap.fromTo(nom, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: ease.soft, overwrite: true });
}

function apply(p: number, derive = 0) {
  if (note !== null) return ecrire(note);
  const base = Math.round(p * (N - 1)) + derive;
  ecrire(((base % N) + N) % N);
}

// État épinglé par une page courte (404, réservation) : data-state="<numéro de carte>".
const epingle = () => {
  const v = document.querySelector<HTMLElement>('[data-state]')?.dataset.state;
  const i = v ? indexDe(v) : -1;
  return i >= 0 ? i / (N - 1) : null;
};

const derive = () => (idle.actif ? Math.floor(Math.min(gsap.ticker.time - debut, FIN) / PAS) + Math.round(idle.x * 2) : 0);
const tick = () => apply(progres, derive());

export function startChiffre() {
  onScroll(({ progress }) => { progres = epingle() ?? progress; apply(progres, derive()); });
  onPage(() => {
    num = document.querySelector('[data-ticket-num]');
    nom = document.querySelector('[data-ticket-nom]');
    affiche = -1;
    note = null;
    debut = gsap.ticker.time;
    progres = epingle() ?? 0;
    apply(progres, derive());
    if (idle.actif) gsap.ticker.add(tick);
    // Le serveur note le numéro survolé ou focalisé.
    const rangs = [...document.querySelectorAll<HTMLElement>('.rang')];
    const off: (() => void)[] = [];
    rangs.forEach((r) => {
      const n = r.querySelector<HTMLElement>('[data-num]')?.dataset.num;
      const i = n ? indexDe(n) : -1;
      if (i < 0) return;
      const on = () => { note = i; ecrire(i); };
      const out = () => { note = null; };
      r.addEventListener('pointerenter', on); r.addEventListener('focusin', on);
      r.addEventListener('pointerleave', out); r.addEventListener('focusout', out);
      off.push(() => { r.removeEventListener('pointerenter', on); r.removeEventListener('focusin', on); r.removeEventListener('pointerleave', out); r.removeEventListener('focusout', out); });
    });
    return () => { gsap.ticker.remove(tick); off.forEach((f) => f()); num = nom = null; };
  });
}
