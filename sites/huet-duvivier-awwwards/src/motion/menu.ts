// Menu mobile : <dialog> modal (focus piégé et Échap natifs), aria-expanded tenu à jour,
// focus rendu au bouton, fermé avant toute navigation (la couche supérieure passerait sur le rideau).
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

export function initMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('.menu-bouton');
    const menu = document.getElementById('menu') as HTMLDialogElement | null;
    if (!bouton || !menu) return;
    const fermer = menu.querySelector<HTMLButtonElement>('.menu__fermer');
    const ouvrir = () => {
      menu.showModal();
      bouton.setAttribute('aria-expanded', 'true');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.out, clearProps: 'clipPath' });
        gsap.fromTo(menu.querySelectorAll('.menu__nav li'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: ease.out, stagger: 0.05, delay: 0.1, clearProps: 'opacity,transform' });
      }
    };
    const surFermeture = () => {
      bouton.setAttribute('aria-expanded', 'false');
      startScroll();
      bouton.focus();
    };
    const surClic = (e: MouseEvent) => {
      if (e.target === menu || (e.target as Element).closest('a')) menu.close();
    };
    const fermerMenu = () => menu.close();
    bouton.addEventListener('click', ouvrir);
    fermer?.addEventListener('click', fermerMenu);
    menu.addEventListener('close', surFermeture);
    menu.addEventListener('click', surClic);
    return () => {
      bouton.removeEventListener('click', ouvrir);
      fermer?.removeEventListener('click', fermerMenu);
      menu.removeEventListener('close', surFermeture);
      menu.removeEventListener('click', surClic);
      if (menu.open) menu.close();
    };
  });
}
