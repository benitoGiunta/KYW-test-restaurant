// Menu du téléphone : la marge « après » couvre l'écran (même geste que la transition de page).
// Bouton « Menu » (aria-expanded), panneau plein écran, focus piégé, Échap ferme, focus rendu au bouton.
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

export function menu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('.entete__menu');
    const panneau = document.getElementById('menu');
    if (!bouton || !panneau) return;
    const fermer = panneau.querySelector<HTMLButtonElement>('.menu__fermer');
    const focalisables = () => [...panneau.querySelectorAll<HTMLElement>('a[href], button')];
    let ouvert = false;

    const ouvrir = () => {
      ouvert = true;
      panneau.hidden = false;
      bouton.setAttribute('aria-expanded', 'true');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(panneau, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.out });
        gsap.fromTo(panneau.querySelectorAll('.menu__liens li'), { xPercent: 12, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.6, ease: ease.out, stagger: 0.05, delay: 0.1 });
      }
      focalisables()[0]?.focus();
    };
    const clore = (rendre = true) => {
      if (!ouvert) return;
      ouvert = false;
      gsap.killTweensOf(panneau);
      gsap.set(panneau, { clearProps: 'clipPath' });
      panneau.hidden = true;
      bouton.setAttribute('aria-expanded', 'false');
      startScroll();
      if (rendre) bouton.focus();
    };
    const basculer = () => (ouvert ? clore() : ouvrir());
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); clore(); return; }
      if (e.key !== 'Tab') return;
      const f = focalisables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    };
    // Un lien ferme le panneau avant la navigation (sinon il resterait sur le rideau).
    const surLien = (e: MouseEvent) => { if ((e.target as HTMLElement).closest('a')) clore(false); };
    const bureau = matchMedia('(min-width: 48rem)');
    const surBureau = () => { if (bureau.matches) clore(false); };

    bouton.addEventListener('click', basculer);
    fermer?.addEventListener('click', () => clore());
    panneau.addEventListener('click', surLien);
    document.addEventListener('keydown', clavier);
    bureau.addEventListener('change', surBureau);
    return () => {
      clore(false);
      bouton.removeEventListener('click', basculer);
      panneau.removeEventListener('click', surLien);
      document.removeEventListener('keydown', clavier);
      bureau.removeEventListener('change', surBureau);
    };
  });
}
