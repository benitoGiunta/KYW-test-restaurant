// Menu plein écran (mobile) : bouton « Menu » à aria-expanded, overlay, focus piégé, Échap ferme,
// focus rendu au bouton. Le rideau du menu se trace comme le rideau de transition (verbe : tracer).
import { gsap } from 'gsap';
import { onPage, ease, stopScroll, startScroll, prefersReducedMotion } from '../engine';

let fermerCourant: (() => void) | null = null;
export const fermerMenu = () => fermerCourant?.();

export function startMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('[data-menu-bouton]');
    const menu = document.getElementById('menu');
    if (!bouton || !menu) return;
    const liens = () => Array.from(menu.querySelectorAll<HTMLElement>('a, button'));
    const ouvrir = () => {
      menu.hidden = false;
      bouton.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-ouvert');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(menu, { '--mb': '100%' }, { '--mb': '0%', duration: 0.7, ease: ease.inOut });
        gsap.fromTo(menu.querySelectorAll('.menu__ligne'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: ease.out, stagger: 0.05, delay: 0.25 });
      }
      liens()[0]?.focus();
      fermerCourant = fermer;
    };
    const fermer = (rendreFocus = true) => {
      if (menu.hidden) return;
      gsap.killTweensOf(menu);
      menu.style.removeProperty('--mb');
      menu.hidden = true;
      bouton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-ouvert');
      startScroll();
      if (rendreFocus) bouton.focus();
      fermerCourant = null;
    };
    const basculer = () => (menu.hidden ? ouvrir() : fermer());
    const clavier = (e: KeyboardEvent) => {
      if (menu.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = [bouton, ...liens()];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const clicLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(false); };
    bouton.addEventListener('click', basculer);
    document.addEventListener('keydown', clavier);
    menu.addEventListener('click', clicLien);
    return () => {
      fermer(false);
      bouton.removeEventListener('click', basculer);
      document.removeEventListener('keydown', clavier);
      menu.removeEventListener('click', clicLien);
    };
  });
}
