// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Signature d08 : le verbe est « insérer ». La transition de page est un module plein qui entre par la droite
// avec son cran, à la couleur du module cliqué (encre sinon), puis ressort à gauche sur la nouvelle page.
import { gsap } from 'gsap';
import { setTransition } from '../engine';
import { initRack } from './rack';

let couleur = '';

export function setupMotion() {
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    const mod = a?.closest<HTMLElement>('[data-module]') ?? (a?.matches('.btn--primary, .btn--devis') ? a : null);
    couleur = mod ? getComputedStyle(mod).backgroundColor : '';
  }, true);

  setTransition({
    leave: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      p.style.background = couleur;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(p, { xPercent: 100, x: 0 }, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' })
        .to(p, { x: 6, duration: 0.07, ease: 'power2.out' })
        .to(p, { x: 0, duration: 0.09, ease: 'power2.in' });
    },
    enter: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .to(p, { xPercent: -100, duration: 0.7, ease: 'power3.inOut' })
        .set(c, { autoAlpha: 0 })
        .add(() => { p.style.background = ''; couleur = ''; });
    },
  });

  initRack();
}
