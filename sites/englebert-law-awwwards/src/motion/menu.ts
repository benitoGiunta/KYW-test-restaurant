// Menu mobile : <dialog> modal plein écran (focus piégé par le navigateur, Échap ferme),
// aria-expanded tenu sur le bouton, focus rendu au bouton à la fermeture.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion } from '../engine';

export function setupMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
    const dlg = document.getElementById('menu') as HTMLDialogElement | null;
    if (!btn || !dlg) return;
    const fermer = dlg.querySelector<HTMLButtonElement>('.menu-fermer');
    const ouvrir = () => {
      dlg.showModal();
      btn.setAttribute('aria-expanded', 'true');
      if (!prefersReducedMotion()) {
        gsap.fromTo(dlg.querySelectorAll('nav li, .menu-pied'), { y: 32, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: ease.out });
      }
    };
    const ferme = () => {
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    };
    const clicLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) dlg.close(); };
    const fermerClic = () => dlg.close();
    const bureau = matchMedia('(min-width: 801px)');
    const auBureau = () => { if (bureau.matches && dlg.open) dlg.close(); };
    btn.addEventListener('click', ouvrir);
    dlg.addEventListener('close', ferme);
    dlg.addEventListener('click', clicLien);
    fermer?.addEventListener('click', fermerClic);
    bureau.addEventListener('change', auBureau);
    return () => {
      btn.removeEventListener('click', ouvrir);
      dlg.removeEventListener('close', ferme);
      dlg.removeEventListener('click', clicLien);
      fermer?.removeEventListener('click', fermerClic);
      bureau.removeEventListener('change', auBureau);
    };
  });
}
