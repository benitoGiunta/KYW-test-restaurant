// Menu mobile : bouton « Menu » (aria-expanded), panneau plein écran, focus piégé, Échap ferme, focus rendu au bouton.
// Sous 60rem seulement ; sans JS, la navigation reste une seconde ligne de l'en-tête.
import { onPage } from '../engine';

export function setupMenu() {
  onPage(() => {
    const tete = document.querySelector<HTMLElement>('.tete');
    const bouton = tete?.querySelector<HTMLButtonElement>('.menu-bouton');
    const nav = tete?.querySelector<HTMLElement>('#nav-principale');
    if (!tete || !bouton || !nav) return;
    const ouvert = () => bouton.getAttribute('aria-expanded') === 'true';
    const fermer = (rendre = true) => {
      bouton.setAttribute('aria-expanded', 'false');
      bouton.textContent = 'Menu';
      tete.classList.remove('is-ouvert');
      document.documentElement.classList.remove('menu-ouvert');
      if (rendre) bouton.focus();
    };
    const ouvrir = () => {
      bouton.setAttribute('aria-expanded', 'true');
      bouton.textContent = 'Fermer';
      tete.classList.add('is-ouvert');
      document.documentElement.classList.add('menu-ouvert');
      nav.querySelector<HTMLElement>('a')?.focus();
    };
    const basculer = () => (ouvert() ? fermer() : ouvrir());
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert()) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const cibles = [bouton, ...nav.querySelectorAll<HTMLElement>('a')];
      const i = cibles.indexOf(document.activeElement as HTMLElement);
      const j = e.shiftKey ? (i <= 0 ? cibles.length - 1 : i - 1) : (i === cibles.length - 1 ? 0 : i + 1);
      e.preventDefault();
      cibles[j].focus();
    };
    const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a') && ouvert()) fermer(false); };
    const large = matchMedia('(min-width: 60rem)');
    const largeur = () => { if (large.matches && ouvert()) fermer(false); };
    bouton.addEventListener('click', basculer);
    document.addEventListener('keydown', clavier);
    nav.addEventListener('click', lien);
    large.addEventListener('change', largeur);
    return () => {
      bouton.removeEventListener('click', basculer);
      document.removeEventListener('keydown', clavier);
      nav.removeEventListener('click', lien);
      large.removeEventListener('change', largeur);
      document.documentElement.classList.remove('menu-ouvert');
    };
  });
}
