// Menu plein écran du téléphone : aria-expanded, focus piégé, Échap ferme, focus rendu au bouton.
// Il s'ouvre depuis l'axe (clip-path) : les deux moitiés s'écartent, puis les lignes montent.
import { gsap } from 'gsap';
import { onPage, ease, stopScroll, startScroll, prefersReducedMotion } from '../engine';

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.site-header .menu-btn[aria-controls]');
    const panneau = document.getElementById('menu-plein');
    if (!btn || !panneau) return;
    const focusables = () => [...panneau.querySelectorAll<HTMLElement>('a[href], button')];
    let ouvert = false;

    const ouvrir = () => {
      ouvert = true;
      panneau.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      stopScroll();
      document.documentElement.style.overflow = 'hidden';
      if (!prefersReducedMotion()) {
        gsap.fromTo(panneau, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut, clearProps: 'clipPath' });
        gsap.fromTo(panneau.querySelectorAll('.menu-plein__liste span'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: ease.out, delay: 0.25 });
      }
      focusables()[1]?.focus(); // premier lien (le bouton Fermer est le premier focusable)
    };
    const fermer = (rendre = true) => {
      if (!ouvert) return;
      ouvert = false;
      btn.setAttribute('aria-expanded', 'false');
      panneau.hidden = true;
      document.documentElement.style.overflow = '';
      startScroll();
      if (rendre) btn.focus();
    };
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const clic = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest('[data-fermer]')) fermer();
      else if (t.closest('a')) fermer(false); // navigation : fermer avant le rideau
    };
    const basculer = () => (ouvert ? fermer() : ouvrir());
    const large = matchMedia('(min-width: 721px)');
    const auLarge = () => { if (large.matches) fermer(false); };
    btn.addEventListener('click', basculer);
    panneau.addEventListener('click', clic);
    document.addEventListener('keydown', clavier);
    large.addEventListener('change', auLarge);
    return () => {
      fermer(false);
      btn.removeEventListener('click', basculer);
      panneau.removeEventListener('click', clic);
      document.removeEventListener('keydown', clavier);
      large.removeEventListener('change', auLarge);
    };
  });
}
