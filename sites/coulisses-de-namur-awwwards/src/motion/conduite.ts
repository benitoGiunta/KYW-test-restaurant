// Module pilote : la conduite. Une variable, `go` (0 = veille, 1 = top donné), distribuée à tous les voyants
// (en-tête, hero, réservation, 404, rideau de transition) par trois variables CSS (--go, --halo, --lum).
// Entrées : le début de page (veille vers go, avec un éclat), le pied « Rideau » (retour en veille),
// la main du visiteur sur un bouton de réservation (pointeur ou focus) et l'entrée de repos (le halo respire).
// Transition de page : le rideau de velours tombe, le régisseur donne le top, le rideau se relève.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, setTransition, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const CHAUD = '.bouton--go, .geant, .resa-cta .go';
const etat = { go: 1, main: 0, eclat: 0 };
const cible = { main: 0 };
let voyants: HTMLElement[] = [];
let rideau: HTMLElement[] = [];
let navigue = false;

function apply() {
  const respire = 0.5 + 0.5 * Math.sin(idle.t * (2.1 + etat.main * 2.4) + idle.x * 1.6);
  const halo = 0.55 + etat.go * (0.4 + respire * 0.6 + etat.main * 0.45) + etat.eclat * 0.9;
  const lum = Math.min(1, (0.2 + 0.6 * etat.go) * (0.5 + 0.5 * respire) + etat.eclat * 0.5);
  for (const v of voyants) {
    v.style.setProperty('--go', etat.go.toFixed(3));
    v.style.setProperty('--halo', halo.toFixed(3));
    v.style.setProperty('--lum', lum.toFixed(3));
  }
}

const top = () => gsap.timeline()
  .to(etat, { go: 1, duration: 0.35, ease: ease.soft, overwrite: 'auto' }, 0)
  .fromTo(etat, { eclat: 1 }, { eclat: 0, duration: 1, ease: ease.out }, 0);

export function startConduite() {
  if (prefersReducedMotion()) return; // les voyants gardent l'état « go » statique du CSS
  rideau = [...document.querySelectorAll<HTMLElement>('#curtain .voyant')];

  setTransition({
    leave: (c) => gsap.timeline()
      .add(() => { navigue = true; })
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: -100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut })
      .to(etat, { go: 0, duration: 0.4, ease: ease.soft, overwrite: 'auto' }, 0.2),
    enter: (c) => gsap.timeline()
      .add(top(), 0)
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.9, ease: ease.inOut }, 0.25)
      .set(c, { autoAlpha: 0 })
      .add(() => {
        navigue = false;
        const lab = document.querySelector('[data-rideau-label]');
        if (lab) lab.textContent = 'Les Coulisses'; // retour arrière : pas de clic, nom par défaut
      }),
  });

  // La main du régisseur : pointeur ou focus sur un bouton de réservation, le voyant s'emballe.
  const chaud = (e: Event) => !!(e.target as Element | null)?.closest?.(CHAUD);
  document.addEventListener('pointerover', (e) => { cible.main = chaud(e) ? 1 : 0; });
  document.addEventListener('focusin', (e) => { cible.main = chaud(e) ? 1 : 0; });

  // Le rideau annonce la destination du lien cliqué.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    const lab = document.querySelector('[data-rideau-label]');
    if (!a || !lab || a.origin !== location.origin) return;
    lab.textContent = a.dataset.top || a.textContent!.replace(/\s+/g, ' ').trim() || 'Les Coulisses';
  });

  gsap.ticker.add(() => {
    etat.main += (cible.main - etat.main) * (1 - Math.pow(0.9, gsap.ticker.deltaRatio()));
    apply();
  });

  onPage(({ intro }) => {
    voyants = [...rideau, ...document.querySelectorAll<HTMLElement>('body > :not(#curtain) .voyant')];
    if (!navigue) { // premier chargement : la feuille est en veille, l'intro donne le top
      etat.go = 0;
      intro.add(top(), 0.45);
    }
    const pied = document.querySelector<HTMLElement>('.pied');
    if (!pied) return () => { voyants = rideau; };
    // Le rideau tombe au pied : le velours descend quand le pied entre dans l'écran.
    gsap.set(pied, { clipPath: 'inset(0% 0% 100% 0%)' });
    const tombe = () => gsap.to(pied, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: ease.inOut });
    if (pied.getBoundingClientRect().top < innerHeight) intro.add(tombe, 0.6); // page courte : le rideau tombe après l'intro
    else ScrollTrigger.create({ trigger: pied, start: 'top 88%', once: true, onEnter: tombe });
    // Fin du service : au pied, les voyants repassent en veille (pages assez longues seulement).
    if (ScrollTrigger.maxScroll(window) > innerHeight) {
      ScrollTrigger.create({ trigger: pied, start: 'top 55%',
        onToggle: (s) => gsap.to(etat, { go: s.isActive ? 0.15 : 1, duration: 0.6, ease: ease.soft, overwrite: 'auto' }) });
    }
    return () => { voyants = rideau; };
  });
}
