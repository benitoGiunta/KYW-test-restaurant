// Menu mobile plein écran : bouton « Menu » (aria-expanded), focus piégé, Échap ferme,
// focus rendu au bouton, défilement arrêté pendant l'ouverture. Code de page dans onPage().
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

let fermerCourant: ((rendre?: boolean) => void) | null = null;

/** Ferme le menu sans animation (appelé au départ d'une navigation). */
export const fermerMenu = () => fermerCourant?.(false);

export function setupMenu() {
  onPage(() => {
    const entete = document.querySelector<HTMLElement>('.entete');
    const bouton = document.querySelector<HTMLButtonElement>('.menu-btn');
    const menu = document.getElementById('menu');
    if (!entete || !bouton || !menu) return;
    const mobile = matchMedia('(max-width: 60rem)');
    // Ordre du DOM : marque, liens du menu, appel, bouton (tout ce qui reste visible au-dessus du panneau).
    const focalisables = () => [...entete.querySelectorAll<HTMLElement>('a[href], button')].filter((e) => e.getClientRects().length > 0);

    const ouvrir = () => {
      entete.classList.add('is-open');
      bouton.setAttribute('aria-expanded', 'true');
      bouton.querySelector('.menu-btn__mot')!.textContent = 'Fermer';
      stopScroll();
      document.addEventListener('keydown', clavier);
      if (!prefersReducedMotion()) {
        gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut, clearProps: 'clipPath' });
        gsap.fromTo(menu.querySelectorAll('.menu__item'), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: ease.out, stagger: 0.06, delay: 0.2 });
      }
      menu.querySelector<HTMLElement>('a[href]')?.focus();
    };
    const fermer = (rendre = true) => {
      if (!entete.classList.contains('is-open')) return;
      entete.classList.remove('is-open');
      bouton.setAttribute('aria-expanded', 'false');
      bouton.querySelector('.menu-btn__mot')!.textContent = 'Menu';
      gsap.killTweensOf(menu);
      gsap.set(menu, { clearProps: 'clipPath' });
      gsap.set(menu.querySelectorAll('.menu__item'), { clearProps: 'transform' });
      document.removeEventListener('keydown', clavier);
      startScroll();
      if (rendre) bouton.focus();
    };
    function clavier(e: KeyboardEvent) {
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focalisables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i === -1)) { e.preventDefault(); f[0].focus(); }
    }
    const basculer = () => (entete.classList.contains('is-open') ? fermer() : ouvrir());
    const largeur = () => { if (!mobile.matches) fermer(false); };

    bouton.addEventListener('click', basculer);
    mobile.addEventListener('change', largeur);
    fermerCourant = fermer;
    return () => {
      fermer(false);
      bouton.removeEventListener('click', basculer);
      mobile.removeEventListener('change', largeur);
      fermerCourant = null;
    };
  });
}
