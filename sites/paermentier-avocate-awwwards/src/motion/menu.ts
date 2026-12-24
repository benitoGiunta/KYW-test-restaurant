// Menu mobile (moins de 761 px) : bouton « Menu » avec aria-expanded, panneau plein écran prune,
// focus piégé entre le bouton et les liens, Échap ferme et rend le focus au bouton.
import { onPage, stopScroll, startScroll } from '../engine';

export const startMenu = () => onPage(() => {
  const entete = document.querySelector<HTMLElement>('[data-entete]');
  const btn = entete?.querySelector<HTMLButtonElement>('.menu-btn');
  const nav = entete?.querySelector<HTMLElement>('#menu');
  if (!entete || !btn || !nav) return;
  const mobile = matchMedia('(max-width: 760px)');
  const liens = () => [btn, ...nav.querySelectorAll<HTMLElement>('a')];
  const ouvert = () => btn.getAttribute('aria-expanded') === 'true';
  const basculer = (o: boolean, rendre = false) => {
    btn.setAttribute('aria-expanded', String(o));
    btn.textContent = o ? 'Fermer' : 'Menu';
    entete.classList.toggle('est-ouvert', o);
    document.documentElement.style.overflow = o ? 'hidden' : '';
    if (o) { stopScroll(); nav.querySelector<HTMLElement>('a')?.focus(); } else startScroll();
    if (rendre) btn.focus();
  };
  const clic = () => basculer(!ouvert());
  const touche = (e: KeyboardEvent) => {
    if (!ouvert()) return;
    if (e.key === 'Escape') { e.preventDefault(); basculer(false, true); return; }
    if (e.key !== 'Tab') return;
    const l = liens(); const i = l.indexOf(document.activeElement as HTMLElement);
    const j = e.shiftKey ? (i <= 0 ? l.length - 1 : i - 1) : (i === -1 || i === l.length - 1 ? 0 : i + 1);
    e.preventDefault(); l[j].focus();
  };
  const fermerSiBureau = () => { if (!mobile.matches && ouvert()) basculer(false); };
  const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a') && ouvert()) basculer(false); };
  btn.addEventListener('click', clic);
  nav.addEventListener('click', lien);
  document.addEventListener('keydown', touche);
  mobile.addEventListener('change', fermerSiBureau);
  return () => {
    btn.removeEventListener('click', clic); nav.removeEventListener('click', lien);
    document.removeEventListener('keydown', touche); mobile.removeEventListener('change', fermerSiBureau);
    document.documentElement.style.overflow = '';
  };
});
