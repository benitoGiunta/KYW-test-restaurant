// Transition « feuille tournée » : la feuille suivante du dossier, réglée, se pose en pivotant sur son coin,
// porte le titre du lien cliqué, souligné au stylo ; puis elle se soulève et découvre la page.
// Reduced motion : le fondu court de l'engine (setTransition ne remplace que la version animée).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

export function initFeuille() {
  const libelle = () => document.querySelector<HTMLElement>('[data-curtain-label]');
  document.addEventListener('click', (ev) => {
    const a = (ev.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    const l = libelle();
    if (!a || !l) return;
    const source = a.querySelector('.ligne__titre, .serif') ?? a;
    const texte = (a.getAttribute('title') || source.textContent || '').replace(/[→§\d.\s]+$/g, '').replace(/^[→\s]+/, '').replace(/\s+/g, ' ').trim();
    l.textContent = texte.length > 2 && texte.length < 70 ? texte : 'Le dossier';
  }, true);

  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const trait = c.querySelector('.curtain__trait path');
      const textes = c.querySelectorAll('.curtain__ref, .curtain__label');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(trait, { strokeDashoffset: 1 })
        .set(textes, { autoAlpha: 0, y: 12 })
        .fromTo(panel, { yPercent: 104, rotation: 4, transformOrigin: '0% 100%' },
          { yPercent: 0, rotation: 0, duration: 0.4, ease: ease.inOut })
        .to(textes, { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.04, ease: 'power2.out' }, '-=0.15')
        .to(trait, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.inOut' }, '-=0.15');
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -104, rotation: -3, transformOrigin: '100% 0%', duration: 0.4, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}
