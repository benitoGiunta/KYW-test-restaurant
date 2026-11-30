// Menu mobile : bouton « Menu » (aria-expanded), calque plein écran, focus piégé, Échap ferme, focus rendu au bouton.
import { onPage, stopScroll, startScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const top = document.querySelector<HTMLElement>('.top');
    const bouton = top?.querySelector<HTMLButtonElement>('.top__menu');
    const nav = top?.querySelector<HTMLElement>('.top__nav');
    if (!top || !bouton || !nav) return;
    const mq = matchMedia('(max-width: 760px)');
    const ouvert = () => bouton.getAttribute('aria-expanded') === 'true';
    const basculer = (o: boolean, rendre = true) => {
      bouton.setAttribute('aria-expanded', String(o));
      bouton.textContent = o ? 'Fermer' : 'Menu';
      top.classList.toggle('is-open', o);
      document.documentElement.classList.toggle('menu-ouvert', o);
      if (o) { stopScroll(); nav.querySelector<HTMLElement>('a')?.focus(); }
      else { startScroll(); if (rendre) bouton.focus(); }
    };
    const clic = () => basculer(!ouvert());
    const touche = (e: KeyboardEvent) => {
      if (!ouvert()) return;
      if (e.key === 'Escape') { e.preventDefault(); basculer(false); return; }
      if (e.key !== 'Tab') return;
      const f = [bouton, ...nav.querySelectorAll<HTMLElement>('a')];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1)!.focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a') && ouvert()) basculer(false, false); };
    const largeur = () => { if (!mq.matches && ouvert()) basculer(false, false); };
    bouton.addEventListener('click', clic);
    document.addEventListener('keydown', touche);
    nav.addEventListener('click', lien);
    mq.addEventListener('change', largeur);
    return () => {
      bouton.removeEventListener('click', clic);
      document.removeEventListener('keydown', touche);
      nav.removeEventListener('click', lien);
      mq.removeEventListener('change', largeur);
      document.documentElement.classList.remove('menu-ouvert');
    };
  });
}
