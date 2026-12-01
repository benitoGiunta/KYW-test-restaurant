// Menu du téléphone : bouton « Menu » (aria-expanded), panneau plein écran qui sort comme un ticket (clip-path),
// focus piégé (boucle Tab), Échap ferme, focus rendu au bouton ; fermé au clic sur un lien avant la transition de page.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, stopScroll, startScroll } from '../engine';

export function initMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('.tete__menu');
    const panneau = document.getElementById('panneau-menu');
    if (!bouton || !panneau) return;
    const focusables = () => [...panneau.querySelectorAll<HTMLElement>('a, button')];
    const ouvrir = () => {
      panneau.hidden = false;
      bouton.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-ouvert');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(panneau, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.out, clearProps: 'clipPath' });
        gsap.from(panneau.querySelectorAll('.panneau-menu__liens li'), { yPercent: 60, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: ease.out, delay: 0.1, clearProps: 'all' });
      }
      focusables()[0]?.focus();
    };
    const fermer = (rendre = true) => {
      if (panneau.hidden) return;
      panneau.hidden = true;
      bouton.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-ouvert');
      startScroll();
      if (rendre) bouton.focus();
    };
    const basculer = () => (panneau.hidden ? ouvrir() : fermer());
    const clavier = (e: KeyboardEvent) => {
      if (panneau.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const premier = f[0];
      const dernier = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === premier || !panneau.contains(document.activeElement))) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && (document.activeElement === dernier || !panneau.contains(document.activeElement))) { e.preventDefault(); premier.focus(); }
    };
    const surLien = (e: Event) => { if ((e.target as Element).closest('a')) fermer(false); };
    const fermeture = panneau.querySelector<HTMLButtonElement>('.panneau-menu__fermer');
    const fermerClic = () => fermer();
    const large = matchMedia('(min-width: 40.01rem)');
    const auLarge = () => { if (large.matches) fermer(false); };
    bouton.addEventListener('click', basculer);
    fermeture?.addEventListener('click', fermerClic);
    panneau.addEventListener('click', surLien);
    document.addEventListener('keydown', clavier);
    large.addEventListener('change', auLarge);
    return () => {
      bouton.removeEventListener('click', basculer);
      fermeture?.removeEventListener('click', fermerClic);
      panneau.removeEventListener('click', surLien);
      document.removeEventListener('keydown', clavier);
      large.removeEventListener('change', auLarge);
      document.documentElement.classList.remove('menu-ouvert');
    };
  });
}
