// Menu plein écran (téléphone et tablette étroite) : bouton « Menu » à aria-expanded, panneau cinabre
// qui descend comme le rideau, focus piégé, Échap ferme, focus rendu au bouton.
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
    const panneau = document.getElementById('menu-plein');
    if (!btn || !panneau) return;
    const fermerBtn = panneau.querySelector<HTMLButtonElement>('.menu-plein__fermer');
    const focusables = () => [...panneau.querySelectorAll<HTMLElement>('a, button')];
    let ouvert = false;
    let tl: gsap.core.Timeline | null = null;

    const clavier = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
      else if (!panneau.contains(document.activeElement)) { e.preventDefault(); premier.focus(); }
    };

    function ouvrir() {
      if (ouvert) return;
      ouvert = true;
      panneau!.hidden = false;
      btn!.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-ouvert');
      stopScroll();
      document.addEventListener('keydown', clavier);
      tl?.kill();
      if (!prefersReducedMotion()) {
        tl = gsap.timeline()
          .fromTo(panneau, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: ease.inOut })
          .fromTo(panneau.querySelectorAll('.menu-plein__ligne'), { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: ease.out, stagger: 0.06 }, 0.25);
      }
      (panneau!.querySelector('a') as HTMLElement | null)?.focus();
    }

    function fermer(rendre = true) {
      if (!ouvert) return;
      ouvert = false;
      btn!.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-ouvert');
      document.removeEventListener('keydown', clavier);
      const fin = () => { panneau!.hidden = true; gsap.set(panneau, { clearProps: 'clipPath' }); startScroll(); };
      tl?.kill();
      if (!rendre || prefersReducedMotion()) fin();
      else tl = gsap.timeline({ onComplete: fin }).to(panneau, { clipPath: 'inset(0 0 100% 0)', duration: 0.45, ease: ease.inOut });
      if (rendre) btn!.focus();
    }

    const basculer = () => (ouvert ? fermer() : ouvrir());
    const fermerSeul = () => fermer();
    const surLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(false); };
    btn.addEventListener('click', basculer);
    fermerBtn?.addEventListener('click', fermerSeul);
    panneau.addEventListener('click', surLien);
    return () => {
      btn.removeEventListener('click', basculer);
      fermerBtn?.removeEventListener('click', fermerSeul);
      panneau.removeEventListener('click', surLien);
      document.removeEventListener('keydown', clavier);
      document.documentElement.classList.remove('menu-ouvert');
      if (ouvert) startScroll();
    };
  });
}
