// Menu mobile : <dialog> plein écran (focus piégé, Échap natif), aria-expanded sur le bouton,
// focus rendu au bouton à la fermeture. Le panneau se lève depuis le bas (verbe du concept).
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

const FOCUSABLE = 'a[href], button:not([disabled])';

export function initMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
    const dlg = document.querySelector<HTMLDialogElement>('#menu');
    if (!btn || !dlg) return;
    const close = dlg.querySelector<HTMLButtonElement>('[data-menu-close]');
    const links = [...dlg.querySelectorAll<HTMLElement>('.menu__nav a')];
    const desk = matchMedia('(min-width: 48rem)');

    const ouvrir = () => {
      dlg.showModal();
      btn.setAttribute('aria-expanded', 'true');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(dlg, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut, clearProps: 'clipPath' });
        gsap.fromTo(links, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.05, delay: 0.25, ease: ease.out });
      }
      close?.focus();
    };
    const fermer = () => { if (dlg.open) dlg.close(); };
    const onClose = () => {
      btn.setAttribute('aria-expanded', 'false');
      gsap.set(links, { clearProps: 'all' });
      startScroll();
      btn.focus();
    };
    // Tab boucle dans le dialogue (Chromium laisse parfois sortir le focus vers le navigateur).
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const f = [...dlg.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    // Un lien ferme le menu avant la navigation (sinon le dialogue reste au-dessus du rideau).
    const onClick = (e: MouseEvent) => { if ((e.target as Element).closest('a')) dlg.close(); };
    const onDesk = () => { if (desk.matches) fermer(); };

    btn.addEventListener('click', ouvrir);
    close?.addEventListener('click', fermer);
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('keydown', onKey);
    dlg.addEventListener('click', onClick);
    desk.addEventListener('change', onDesk);
    return () => {
      btn.removeEventListener('click', ouvrir);
      close?.removeEventListener('click', fermer);
      dlg.removeEventListener('close', onClose);
      dlg.removeEventListener('keydown', onKey);
      dlg.removeEventListener('click', onClick);
      desk.removeEventListener('change', onDesk);
      if (dlg.open) dlg.close();
    };
  });
}
