// Menu mobile (sous 40rem) : bouton « Menu » avec aria-expanded, panneau plein écran (colonne A),
// focus piégé entre le bouton et les liens, Échap ferme et rend le focus au bouton.
import { onPage, stopScroll, startScroll } from '../engine';

export function menu() {
  onPage(() => {
    const entete = document.querySelector<HTMLElement>('.entete');
    const btn = entete?.querySelector<HTMLButtonElement>('[data-menu]');
    const nav = entete?.querySelector<HTMLElement>('#nav-principale');
    if (!entete || !btn || !nav) return;

    const ouvert = () => entete.classList.contains('is-open');
    const fermer = (rendre = true) => {
      if (!ouvert()) return;
      entete.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Menu';
      startScroll();
      if (rendre) btn.focus();
    };
    const ouvrir = () => {
      entete.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      btn.textContent = 'Fermer';
      stopScroll();
      nav.querySelector<HTMLElement>('a')?.focus();
    };
    const clic = () => (ouvert() ? fermer() : ouvrir());
    const touche = (e: KeyboardEvent) => {
      if (!ouvert()) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = [btn, ...nav.querySelectorAll<HTMLElement>('a')];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (i === -1) { e.preventDefault(); f[0].focus(); }
      else if (e.shiftKey && i === 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const lien = (e: Event) => { if ((e.target as Element).closest('a')) fermer(false); };
    const mq = matchMedia('(min-width: 40.0625rem)');
    const large = () => { if (mq.matches) fermer(false); };

    btn.addEventListener('click', clic);
    document.addEventListener('keydown', touche);
    nav.addEventListener('click', lien);
    mq.addEventListener('change', large);
    return () => {
      fermer(false);
      btn.removeEventListener('click', clic);
      document.removeEventListener('keydown', touche);
      nav.removeEventListener('click', lien);
      mq.removeEventListener('change', large);
    };
  });
}
