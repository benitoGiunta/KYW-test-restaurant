// Menu du téléphone : bouton « Menu » (aria-expanded), panneau plein écran qui descend et se pose,
// focus piégé, Échap ferme, focus rendu au bouton. Au bureau, la nav reste une liste visible.
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';
import { dessinerChaise } from './chaises';

export function initMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('.entete__menu');
    const nav = document.getElementById('menu');
    if (!bouton || !nav) return;
    const fermer = nav.querySelector<HTMLButtonElement>('.menu__fermer');
    const focusables = () => [...nav.querySelectorAll<HTMLElement>('a[href], button')];
    let ouvert = false;

    const ouvrir = () => {
      ouvert = true;
      bouton.setAttribute('aria-expanded', 'true');
      nav.classList.add('est-ouvert');
      document.documentElement.classList.add('menu-ouvert');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(nav, { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut });
        const chaise = nav.querySelector<SVGElement>('.menu__chaise');
        if (chaise) dessinerChaise(chaise, 0.8).delay(0.3);
        gsap.fromTo(nav.querySelectorAll('li'), { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: ease.out, stagger: 0.05, delay: 0.25 });
      }
      (nav.querySelector<HTMLElement>('li a') || fermer)?.focus();
    };
    const clore = (rendreFocus = true) => {
      if (!ouvert) return;
      ouvert = false;
      bouton.setAttribute('aria-expanded', 'false');
      gsap.killTweensOf(nav);
      gsap.set(nav, { clearProps: 'transform' });
      nav.classList.remove('est-ouvert');
      document.documentElement.classList.remove('menu-ouvert');
      startScroll();
      if (rendreFocus) bouton.focus();
    };
    const auClavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); clore(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    };
    const basculer = () => (ouvert ? clore() : ouvrir());
    const surLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) clore(false); };
    const surFermer = () => clore();
    const largeur = matchMedia('(min-width: 40.0625rem)');
    const auResize = () => { if (largeur.matches) clore(false); };

    bouton.addEventListener('click', basculer);
    fermer?.addEventListener('click', surFermer);
    nav.addEventListener('click', surLien);
    document.addEventListener('keydown', auClavier);
    largeur.addEventListener('change', auResize);
    return () => {
      clore(false);
      bouton.removeEventListener('click', basculer);
      fermer?.removeEventListener('click', surFermer);
      nav.removeEventListener('click', surLien);
      document.removeEventListener('keydown', auClavier);
      largeur.removeEventListener('change', auResize);
    };
  });
}
