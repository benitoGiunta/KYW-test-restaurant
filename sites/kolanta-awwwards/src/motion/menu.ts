// Menu mobile accessible : <dialog> modal (le reste devient inerte), aria-expanded synchronisé,
// focus piégé (Tab boucle), Échap ferme (événement cancel natif), focus rendu au bouton,
// défilement arrêté pendant l'ouverture, fermeture avant toute navigation (le dialog est en couche supérieure).
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, ease, prefersReducedMotion } from '../engine';

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
    const dlg = document.getElementById('menu-mobile') as HTMLDialogElement | null;
    if (!btn || !dlg) return;
    const fermer = dlg.querySelector<HTMLButtonElement>('[data-menu-fermer]');
    const focusables = () => [...dlg.querySelectorAll<HTMLElement>('a[href], button')];

    const ouvrir = () => {
      dlg.showModal();
      btn.setAttribute('aria-expanded', 'true');
      stopScroll();
      focusables()[1]?.focus(); // premier lien (le 0 est « Fermer »)
      if (prefersReducedMotion()) return;
      gsap.fromTo(dlg, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut, clearProps: 'clipPath' });
      gsap.fromTo(dlg.querySelectorAll('.feuille__lien span'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: ease.out, delay: 0.2 });
    };
    const surFermeture = () => { btn.setAttribute('aria-expanded', 'false'); startScroll(); btn.focus(); };
    const piege = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const f = focusables();
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    };
    const surClic = (e: Event) => { if ((e.target as HTMLElement).closest('a')) dlg.close(); };
    const fermerClic = () => dlg.close();

    btn.addEventListener('click', ouvrir);
    fermer?.addEventListener('click', fermerClic);
    dlg.addEventListener('close', surFermeture);
    dlg.addEventListener('keydown', piege);
    dlg.addEventListener('click', surClic);
    return () => {
      btn.removeEventListener('click', ouvrir);
      fermer?.removeEventListener('click', fermerClic);
      dlg.removeEventListener('close', surFermeture);
      dlg.removeEventListener('keydown', piege);
      dlg.removeEventListener('click', surClic);
      if (dlg.open) dlg.close();
    };
  });
}
