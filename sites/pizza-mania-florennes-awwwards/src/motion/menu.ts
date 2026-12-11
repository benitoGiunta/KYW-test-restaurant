// Menu plein écran du téléphone : bouton « Menu » (aria-expanded), panneau tomate qui monte comme un couvercle de
// boîte, focus piégé, Échap ferme, focus rendu au bouton. Sans JS, la nav reste en ligne (voir site.css).
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, prefersReducedMotion, ease } from '../engine';

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.tete__menu');
    const panneau = document.getElementById('menu');
    if (!btn || !panneau) return;
    const liens = () => [...panneau.querySelectorAll<HTMLElement>('a, button')];
    let ouvert = false;
    let tl: gsap.core.Timeline | null = null;

    const fermer = (rendreFocus = true) => {
      if (!ouvert) return;
      ouvert = false;
      btn.setAttribute('aria-expanded', 'false');
      btn.querySelector('.tete__menu-txt')!.textContent = 'Menu';
      document.documentElement.classList.remove('menu-ouvert');
      startScroll();
      tl?.kill();
      if (prefersReducedMotion()) panneau.hidden = true;
      else tl = gsap.timeline({ onComplete: () => { panneau.hidden = true; } })
        .to(panneau, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5, ease: ease.inOut });
      if (rendreFocus) btn.focus();
    };
    const ouvrir = () => {
      ouvert = true;
      panneau.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.querySelector('.tete__menu-txt')!.textContent = 'Fermer';
      document.documentElement.classList.add('menu-ouvert');
      stopScroll();
      tl?.kill();
      if (!prefersReducedMotion()) {
        tl = gsap.timeline()
          .fromTo(panneau, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut }, 0)
          .fromTo(panneau.querySelectorAll('.menu__ligne > *'), { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.05, ease: ease.out }, 0.25);
      }
      liens()[0]?.focus();
    };
    const bascule = () => (ouvert ? fermer() : ouvrir());
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const pieges = [btn, ...liens()];
      const i = pieges.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); pieges[pieges.length - 1].focus(); }
      else if (!e.shiftKey && i === pieges.length - 1) { e.preventDefault(); pieges[0].focus(); }
      else if (i === -1) { e.preventDefault(); pieges[0].focus(); }
    };
    const clicLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(false); };
    const large = matchMedia('(min-width: 44.0625rem)');
    const auLarge = () => { if (large.matches) fermer(false); };

    btn.addEventListener('click', bascule);
    document.addEventListener('keydown', clavier);
    panneau.addEventListener('click', clicLien);
    large.addEventListener('change', auLarge);
    return () => {
      btn.removeEventListener('click', bascule);
      document.removeEventListener('keydown', clavier);
      panneau.removeEventListener('click', clicLien);
      large.removeEventListener('change', auLarge);
      if (ouvert) { document.documentElement.classList.remove('menu-ouvert'); startScroll(); }
    };
  });
}
