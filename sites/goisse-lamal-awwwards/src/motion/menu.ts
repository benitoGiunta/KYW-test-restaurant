// Menu mobile : bouton « Menu » (aria-expanded), panneau plein écran, focus piégé,
// Échap ferme, focus rendu au bouton. Le panneau se déroule depuis la gauche comme une parcelle relevée (clip-path), sauf en mouvement réduit.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion } from '../engine';

export function initMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
    const panneau = document.getElementById('menu');
    if (!btn || !panneau) return;
    const fermer = panneau.querySelector<HTMLButtonElement>('.menu__fermer');
    const focusables = () => [...panneau.querySelectorAll<HTMLElement>('a, button')];
    let ouvert = false;

    const ouvrir = () => {
      ouvert = true;
      panneau.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-ouvert');
      if (!prefersReducedMotion()) {
        gsap.fromTo(panneau, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.out });
        gsap.fromTo(panneau.querySelectorAll('.menu__liens li'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: ease.out, delay: 0.12 });
      }
      focusables()[0]?.focus();
    };
    const clore = (rendre = true) => {
      if (!ouvert) return;
      ouvert = false;
      btn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-ouvert');
      gsap.killTweensOf(panneau);
      gsap.set(panneau, { clearProps: 'clipPath' });
      panneau.hidden = true;
      if (rendre) btn.focus();
    };
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); clore(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const premier = f[0];
      const dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
      else if (!panneau.contains(document.activeElement)) { e.preventDefault(); premier.focus(); }
    };
    const basculer = () => (ouvert ? clore() : ouvrir());
    const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) clore(false); };
    const bureau = matchMedia('(min-width: 801px)');
    const surBureau = () => { if (bureau.matches) clore(false); };

    btn.addEventListener('click', basculer);
    fermer?.addEventListener('click', () => clore());
    panneau.addEventListener('click', lien);
    document.addEventListener('keydown', clavier);
    bureau.addEventListener('change', surBureau);
    return () => {
      clore(false);
      btn.removeEventListener('click', basculer);
      panneau.removeEventListener('click', lien);
      document.removeEventListener('keydown', clavier);
      bureau.removeEventListener('change', surBureau);
    };
  });
}
