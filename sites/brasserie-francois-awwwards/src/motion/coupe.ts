// Module pilote « La coupe » (patterns.md § 1). Une variable : le niveau de la maison sous la ligne de lecture
// (étage, salle, terrasse/air), lue au défilement. Elle est distribuée à tout ce qui porte le concept :
//   - le repère de niveau fixe (#repere) : le chariot se hisse d'un palier à l'autre comme un monte-plats
//     (ease.inOut), le nom du niveau change, ses couleurs suivent le niveau ([data-niveau] repeint les rôles) ;
//   - l'en-tête : il prend la couleur du niveau traversé (transition CSS) et nomme le niveau au téléphone.
// Pointeur : le chariot penche de quelques pixels vers la hauteur du pointeur. Repos : le câble du monte-plats
// défile à vitesse constante (plus vite quand on défile) ; le tout reste immobile en mouvement réduit.
import { gsap } from 'gsap';
import { onPage, onScroll, scrollState, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const PALIER: Record<string, number> = { etage: 0, salle: 1, air: 2 };
const NOM: Record<string, string> = { etage: 'Étage', salle: 'Salle', air: 'Terrasse' };

let sections: HTMLElement[] = [];
let courant = '';
let hisser: ((v: number) => void) | null = null;
let palier = 1;
let pas = 0; // hauteur d'un palier sur le rail, en px
let fil = 0; // décalage du câble, en px

function niveauSous(): string {
  const ligne = innerHeight * 0.38;
  for (const s of sections) {
    const r = s.getBoundingClientRect();
    if (r.top <= ligne && r.bottom > ligne) return s.dataset.niveau || 'salle';
  }
  return courant || 'salle';
}

function appliquer(force = false) {
  const n = niveauSous();
  if (n === courant && !force) return;
  courant = n;
  palier = PALIER[n] ?? 1;
  document.querySelector('.top')?.setAttribute('data-niveau', n);
  document.getElementById('repere')?.setAttribute('data-niveau', n);
  document.querySelectorAll<HTMLElement>('[data-repere-nom]').forEach((el) => {
    if (el.textContent !== NOM[n]) el.textContent = NOM[n] ?? '';
  });
  if (hisser) hisser(palier * pas);
}

export function startCoupe() {
  const reduit = prefersReducedMotion();
  const repere = document.getElementById('repere');
  const rail = repere?.querySelector<HTMLElement>('.repere__rail');
  const chariot = repere?.querySelector<HTMLElement>('.repere__chariot');
  const marque = repere?.querySelector<HTMLElement>('.repere__marque');
  const mesurer = () => { pas = rail ? rail.offsetHeight / 2 : 0; };
  mesurer();
  if (chariot) {
    if (reduit) hisser = (y) => gsap.set(chariot, { y });
    else {
      const q = gsap.quickTo(chariot, 'y', { duration: 0.9, ease: ease.inOut });
      hisser = (y) => q(y);
    }
  }
  addEventListener('resize', () => { mesurer(); if (chariot) gsap.set(chariot, { y: palier * pas }); }, { passive: true });

  onScroll(() => appliquer());

  // Repos et pointeur : sur l'horloge GSAP, seulement si le repère est affiché (bureau) et le mouvement permis.
  if (!reduit && rail && marque) {
    const visible = matchMedia('(min-width: 56.01rem)');
    gsap.ticker.add((_t, dt) => {
      if (!visible.matches || document.hidden) return;
      const v = Math.min(Math.abs(scrollState().velocity), 60);
      fil = (fil + (dt / 1000) * (5 + v * 0.6)) % 1000;
      rail.style.setProperty('--fil', `${fil.toFixed(2)}px`);
      gsap.set(marque, { y: idle.y * 10 + Math.sin(idle.t * 1.3) * 1.5 });
    });
  }

  onPage(() => {
    sections = [...document.querySelectorAll<HTMLElement>('main [data-niveau], .pied[data-niveau]')];
    courant = '';
    mesurer();
    appliquer(true);
    return () => { sections = []; };
  });
}
