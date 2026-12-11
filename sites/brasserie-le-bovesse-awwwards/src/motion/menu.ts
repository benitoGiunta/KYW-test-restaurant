// Menu plein écran (téléphone) : <dialog> modal (focus piégé, Échap natif), aria-expanded tenu, focus rendu au bouton.
// Ouverture : le panneau sapin monte comme la buée (store), les liens arrivent ensuite (stagger 50 ms).
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, stopScroll, startScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const dlg = document.getElementById('menu-plein') as HTMLDialogElement | null;
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
    if (!dlg || !btn) return;
    const fermerBtn = dlg.querySelector<HTMLButtonElement>('[data-menu-fermer]')!;
    const liens = dlg.querySelectorAll<HTMLElement>('.plein__liens li, .plein__bas');
    const anim = !prefersReducedMotion();

    const ouvrir = () => {
      dlg.showModal();
      btn.setAttribute('aria-expanded', 'true');
      stopScroll();
      if (anim) {
        gsap.fromTo(dlg, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.6, ease: ease.inOut });
        gsap.fromTo(liens, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: ease.out, stagger: 0.05, delay: 0.25 });
      }
    };
    const fermer = () => { if (dlg.open) dlg.close(); };
    const surFermeture = () => {
      btn.setAttribute('aria-expanded', 'false');
      gsap.set([dlg, ...liens], { clearProps: 'clipPath,transform,opacity,visibility' });
      startScroll();
      btn.focus();
    };
    const surLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(); }; // avant la transition : le dialog resterait au-dessus du rideau

    const piege = (e: KeyboardEvent) => { // le dialog modal laisse sortir le focus vers le navigateur : on boucle
      if (e.key !== 'Tab') return;
      const f = [...dlg.querySelectorAll<HTMLElement>('a[href], button')];
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    };
    btn.addEventListener('click', ouvrir);
    dlg.addEventListener('keydown', piege);
    fermerBtn.addEventListener('click', fermer);
    dlg.addEventListener('close', surFermeture);
    dlg.addEventListener('click', surLien);
    return () => {
      btn.removeEventListener('click', ouvrir);
      fermerBtn.removeEventListener('click', fermer);
      dlg.removeEventListener('close', surFermeture);
      dlg.removeEventListener('click', surLien);
      dlg.removeEventListener('keydown', piege);
      if (dlg.open) dlg.close();
    };
  });
}
