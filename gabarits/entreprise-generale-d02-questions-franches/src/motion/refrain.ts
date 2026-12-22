// Le verbe du site : rouler. Une fente `.roule` (grille d'une case, overflow clip) garde un seul texte ;
// le remplacer fait sortir l'ancien par le haut et monter le nouveau (sens inverse quand on remonte).
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../engine';

export const ROULE = { duration: 0.6, ease: 'power3.inOut' };

export function rouler(fente: HTMLElement, texte: string, { sens = 1, delay = 0 }: { sens?: 1 | -1; delay?: number } = {}) {
  const actuel = fente.lastElementChild as HTMLElement | null;
  if (!actuel || actuel.textContent === texte) return false;
  // Un roulement déjà en cours : ce qui sortait disparaît, ce qui entrait repart d'où il est.
  Array.from(fente.children).slice(0, -1).forEach((n) => { gsap.killTweensOf(n); n.remove(); });
  gsap.killTweensOf(actuel);
  const neuf = actuel.cloneNode(false) as HTMLElement;
  neuf.removeAttribute('style');
  neuf.textContent = texte;
  fente.append(neuf);
  if (prefersReducedMotion()) { actuel.remove(); return true; }
  gsap.to(actuel, { ...ROULE, delay, yPercent: -110 * sens, onComplete: () => actuel.remove() });
  gsap.fromTo(neuf, { yPercent: 110 * sens }, { ...ROULE, delay, yPercent: 0 });
  return true;
}

/** Entrée : le texte en place monte une fois dans sa fente. */
export function entrer(el: Element | null, delay = 0) {
  if (!el || prefersReducedMotion()) return;
  gsap.fromTo(el, { yPercent: 110 }, { ...ROULE, ease: 'power3.out', delay, yPercent: 0 });
}
