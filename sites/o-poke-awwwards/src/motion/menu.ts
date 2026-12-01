// Menu mobile accessible : bouton « Menu » (aria-expanded), panneau plein écran nappé du haut,
// focus piégé, Échap ferme, focus rendu au bouton. Fonctionne aussi en mouvement réduit (sans nappe).
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, stopScroll, startScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
    const panel = document.getElementById('menu');
    if (!btn || !panel) return;
    const fermer = panel.querySelector<HTMLButtonElement>('[data-menu-fermer]');
    const focusables = () => [...panel.querySelectorAll<HTMLElement>('a[href], button')];
    let ouvert = false;

    const open = () => {
      ouvert = true;
      panel.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-ouvert');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut });
        gsap.fromTo(panel.querySelectorAll('li'), { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: ease.out, delay: 0.25 });
      }
      (fermer ?? focusables()[0])?.focus();
    };
    const close = (rendre = true) => {
      if (!ouvert) return;
      ouvert = false;
      btn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-ouvert');
      startScroll();
      const fin = () => { panel.hidden = true; };
      if (prefersReducedMotion()) fin();
      else gsap.to(panel, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.45, ease: ease.inOut, onComplete: fin });
      if (rendre) btn.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const onLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) close(false); };
    const toggle = () => (ouvert ? close() : open());
    btn.addEventListener('click', toggle);
    fermer?.addEventListener('click', () => close());
    panel.addEventListener('click', onLien);
    document.addEventListener('keydown', onKey);
    return () => {
      btn.removeEventListener('click', toggle);
      panel.removeEventListener('click', onLien);
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-ouvert');
      if (ouvert) startScroll();
    };
  });
}
