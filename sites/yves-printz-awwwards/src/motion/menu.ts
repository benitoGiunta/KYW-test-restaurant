// Menu mobile (sous 1024 px) : bouton « Menu » avec aria-expanded, panneau plein écran où les liens
// sont des onglets décalés comme ceux de la farde, focus piégé, Échap ferme, focus rendu au bouton.
// Sans JS, la navigation reste une bande défilante (CSS html:not(.js)).
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const tete = document.querySelector<HTMLElement>('.tete');
    const bouton = tete?.querySelector<HTMLButtonElement>('.tete__menu');
    const nav = tete?.querySelector<HTMLElement>('nav');
    if (!tete || !bouton || !nav) return;
    const mq = matchMedia('(max-width: 1023px)');
    const cibles = () => [...nav.querySelectorAll<HTMLElement>('a'), tete.querySelector<HTMLElement>('.tete__tel'), bouton].filter(Boolean) as HTMLElement[];
    let ouvert = false;

    const fermer = (rendreFocus = true) => {
      if (!ouvert) return;
      ouvert = false;
      tete.classList.remove('est-ouvert');
      bouton.setAttribute('aria-expanded', 'false');
      bouton.textContent = 'Menu';
      document.documentElement.style.overflow = '';
      startScroll();
      if (rendreFocus) bouton.focus();
    };
    const ouvrir = () => {
      ouvert = true;
      tete.classList.add('est-ouvert');
      bouton.setAttribute('aria-expanded', 'true');
      bouton.textContent = 'Fermer';
      document.documentElement.style.overflow = 'hidden';
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(nav.querySelectorAll('li'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, stagger: 0.06, ease: ease.out, clearProps: 'clipPath' });
      }
      nav.querySelector<HTMLElement>('a')?.focus();
    };
    const basculer = () => (ouvert ? fermer() : ouvrir());
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const liste = cibles();
      const i = liste.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); liste[liste.length - 1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === liste.length - 1)) { e.preventDefault(); liste[0].focus(); }
    };
    const clicLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(false); };
    const largeur = () => { if (!mq.matches) fermer(false); };

    bouton.addEventListener('click', basculer);
    document.addEventListener('keydown', clavier);
    nav.addEventListener('click', clicLien);
    mq.addEventListener('change', largeur);
    return () => {
      fermer(false);
      bouton.removeEventListener('click', basculer);
      document.removeEventListener('keydown', clavier);
      nav.removeEventListener('click', clicLien);
      mq.removeEventListener('change', largeur);
    };
  });
}
