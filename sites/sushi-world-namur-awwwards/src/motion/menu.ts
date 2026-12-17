// Menu plein écran du téléphone (motion.md « Full-screen menu overlay ») : bouton « Menu » à aria-expanded,
// panneau fuchsia qui tombe en huit tranches, focus piégé, Échap ferme, focus rendu au bouton.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, stopScroll, startScroll } from '../engine';

let fermerMaintenant: (() => void) | null = null;
/** Appelé par la transition de page : le menu se ferme sans animation avant que le rideau ne tombe. */
export const fermerMenu = () => fermerMaintenant?.();

export function startMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
    const panneau = document.getElementById('menu');
    if (!bouton || !panneau) return;
    const fermer = panneau.querySelector<HTMLButtonElement>('[data-menu-fermer]');
    const focusables = () => [...panneau.querySelectorAll<HTMLElement>('a[href], button')];
    let ouvert = false;

    const ouvrir = () => {
      if (ouvert) return;
      ouvert = true;
      panneau.hidden = false;
      bouton.setAttribute('aria-expanded', 'true');
      stopScroll();
      document.addEventListener('keydown', clavier);
      if (!prefersReducedMotion()) {
        gsap.fromTo(panneau.querySelectorAll('.menu-plein__tranche'), { yPercent: -101 }, { yPercent: 0, duration: 0.55, stagger: 0.035, ease: ease.inOut });
        gsap.fromTo(panneau.querySelectorAll('.menu-plein__mot'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: ease.out, delay: 0.35 });
      }
      focusables()[1]?.focus(); // premier lien (0 = Fermer)
    };
    const clore = (rendreFocus = true) => {
      if (!ouvert) return;
      ouvert = false;
      gsap.killTweensOf(panneau.querySelectorAll('.menu-plein__tranche, .menu-plein__mot'));
      panneau.hidden = true;
      bouton.setAttribute('aria-expanded', 'false');
      document.removeEventListener('keydown', clavier);
      startScroll();
      if (rendreFocus) bouton.focus();
    };
    const clavier = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); clore(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === premier || !panneau.contains(document.activeElement))) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && (document.activeElement === dernier || !panneau.contains(document.activeElement))) { e.preventDefault(); premier.focus(); }
    };
    const surLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) clore(false); };
    const bureau = matchMedia('(min-width: 40.01rem)');
    const surBureau = () => { if (bureau.matches) clore(false); };

    bouton.addEventListener('click', ouvrir);
    fermer?.addEventListener('click', () => clore());
    panneau.addEventListener('click', surLien);
    bureau.addEventListener('change', surBureau);
    fermerMaintenant = () => clore(false);
    return () => {
      clore(false);
      bouton.removeEventListener('click', ouvrir);
      panneau.removeEventListener('click', surLien);
      bureau.removeEventListener('change', surBureau);
      fermerMaintenant = null;
    };
  });
}
