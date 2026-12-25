// Menu mobile (moins de 40rem) : bouton « Menu » avec aria-expanded, panneau plein écran, focus
// piégé (Tab et Maj+Tab bouclent), Échap ferme, focus rendu au bouton. Sans JS, la navigation reste
// affichée dans l'en-tête (CSS : .js seulement).
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

export function initMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.menu-bouton');
    const nav = document.getElementById('nav-principale');
    const fermer = nav?.querySelector<HTMLButtonElement>('.menu-fermer');
    if (!btn || !nav || !fermer) return;
    const mq = matchMedia('(max-width: 39.99rem)');
    let ouvert = false;

    const ouvrir = () => {
      ouvert = true;
      nav.dataset.ouvert = '';
      btn.setAttribute('aria-expanded', 'true');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(nav, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.out, clearProps: 'clipPath' });
        gsap.fromTo(nav.querySelectorAll('li'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, delay: 0.12, ease: ease.out, clearProps: 'opacity,transform' });
      }
      fermer.focus();
    };
    const fermerMenu = (rendre = true) => {
      if (!ouvert) return;
      ouvert = false;
      delete nav.dataset.ouvert;
      btn.setAttribute('aria-expanded', 'false');
      startScroll();
      if (rendre) btn.focus();
    };
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermerMenu(); return; }
      if (e.key !== 'Tab') return;
      const f = Array.from(nav.querySelectorAll<HTMLElement>('button, a[href]'));
      const premier = f[0];
      const dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
      else if (!nav.contains(document.activeElement)) { e.preventDefault(); premier.focus(); }
    };
    const basculer = () => (ouvert ? fermerMenu() : ouvrir());
    const clicFermer = () => fermerMenu();
    const clicLien = (e: Event) => { if ((e.target as Element).closest('a')) fermerMenu(false); };
    const largeur = () => { if (!mq.matches) fermerMenu(false); };

    btn.addEventListener('click', basculer);
    fermer.addEventListener('click', clicFermer);
    nav.addEventListener('click', clicLien);
    document.addEventListener('keydown', clavier);
    mq.addEventListener('change', largeur);
    return () => {
      btn.removeEventListener('click', basculer);
      fermer.removeEventListener('click', clicFermer);
      nav.removeEventListener('click', clicLien);
      document.removeEventListener('keydown', clavier);
      mq.removeEventListener('change', largeur);
      if (ouvert) { ouvert = false; startScroll(); }
    };
  });
}
