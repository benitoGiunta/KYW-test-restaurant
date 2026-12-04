// Menu mobile plein écran (motion.md « Full-screen menu overlay ») : aria-expanded, focus piégé, Échap, focus rendu.
// Ouverture : le panneau se découvre du haut (clip-path), les lignes passent d'un cran (yPercent 110 → 0), le verbe du site.
import { gsap } from 'gsap';
import { onPage, ease, stopScroll, startScroll, prefersReducedMotion } from '../engine';

let fermerCourant: (() => void) | null = null;
/** Ferme le menu sans animation (appelé quand une navigation commence). */
export const fermerMenu = () => fermerCourant?.();

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
    const menu = document.querySelector<HTMLElement>('[data-menu]');
    if (!btn || !menu) return;
    const label = btn.querySelector<HTMLElement>('[data-menu-label]')!;
    const lignes = menu.querySelectorAll<HTMLElement>('.menu__txt, .menu__num, .menu__appel');
    let ouvert = false;
    let tl: gsap.core.Timeline | null = null;
    const focusables = () => [btn, ...menu.querySelectorAll<HTMLElement>('a[href]')];

    const ouvrir = () => {
      ouvert = true;
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      label.textContent = 'Fermer';
      document.documentElement.classList.add('menu-ouvert');
      stopScroll();
      tl?.kill();
      if (!prefersReducedMotion()) {
        tl = gsap.timeline()
          .fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut })
          .fromTo(lignes, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: ease.out, stagger: 0.05 }, 0.25);
      }
      menu.querySelector<HTMLElement>('a[href]')?.focus();
    };
    const fermer = (rendreFocus = true, anime = true) => {
      if (!ouvert) return;
      ouvert = false;
      btn.setAttribute('aria-expanded', 'false');
      label.textContent = 'Menu';
      document.documentElement.classList.remove('menu-ouvert');
      tl?.kill();
      const fin = () => { menu.hidden = true; gsap.set([menu, ...lignes], { clearProps: 'clipPath,transform' }); };
      if (anime && !prefersReducedMotion()) tl = gsap.timeline({ onComplete: fin }).to(menu, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5, ease: ease.inOut });
      else fin();
      startScroll();
      if (rendreFocus) btn.focus();
    };
    const onBtn = () => (ouvert ? fermer() : ouvrir());
    const onKey = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const onResize = () => { if (ouvert && matchMedia('(min-width: 48.01rem)').matches) fermer(false, false); };
    fermerCourant = () => fermer(false, false);
    btn.addEventListener('click', onBtn);
    document.addEventListener('keydown', onKey);
    addEventListener('resize', onResize);
    return () => {
      fermer(false, false);
      fermerCourant = null;
      btn.removeEventListener('click', onBtn);
      document.removeEventListener('keydown', onKey);
      removeEventListener('resize', onResize);
    };
  });
}
