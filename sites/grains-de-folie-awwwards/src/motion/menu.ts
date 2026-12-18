// Menu mobile : <dialog> modal plein écran (focus piégé, Échap ferme, focus rendu au bouton).
// Le carnet descend comme un rideau de service (clip-path), retiré à la fermeture.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion } from '../engine';

export function startMenu() {
  onPage(() => {
    const ouvrir = document.querySelector<HTMLButtonElement>('[data-menu-open]');
    const carnet = document.querySelector<HTMLDialogElement>('#carnet');
    if (!ouvrir || !carnet) return;
    const focalisables = () => [...carnet.querySelectorAll<HTMLElement>('a[href], button')];
    const open = () => {
      carnet.showModal();
      carnet.querySelector<HTMLElement>('[data-menu-close]')?.focus(); // le focus entre dans le carnet
      ouvrir.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-ouvert');
      if (!prefersReducedMotion()) {
        gsap.fromTo(carnet, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut, clearProps: 'clipPath' });
        gsap.from(carnet.querySelectorAll('.carnet__liens li'), { yPercent: 60, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: ease.out, delay: 0.25, clearProps: 'all' });
      }
    };
    const fermer = () => { if (carnet.open) carnet.close(); };
    const aLaFermeture = () => {
      ouvrir.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-ouvert');
      gsap.set(carnet, { clearProps: 'clipPath' });
      ouvrir.focus();
    };
    const boucle = (e: KeyboardEvent) => { // Tab reste dans le carnet (lecons : sortie vers le navigateur)
      if (e.key !== 'Tab') return;
      const f = focalisables(); const premier = f[0]; const dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    };
    const surLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(); }; // fermer avant la navigation
    ouvrir.addEventListener('click', open);
    carnet.querySelector('[data-menu-close]')?.addEventListener('click', fermer);
    carnet.addEventListener('close', aLaFermeture);
    carnet.addEventListener('keydown', boucle);
    carnet.addEventListener('click', surLien);
    return () => {
      ouvrir.removeEventListener('click', open);
      carnet.removeEventListener('close', aLaFermeture);
      carnet.removeEventListener('keydown', boucle);
      carnet.removeEventListener('click', surLien);
      if (carnet.open) carnet.close();
      document.documentElement.classList.remove('menu-ouvert');
    };
  });
}
