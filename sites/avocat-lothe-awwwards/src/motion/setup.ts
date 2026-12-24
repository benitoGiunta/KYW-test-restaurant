// Appelé une fois par l'adaptateur (start(setupMotion)) : transition du concept, pilote, menu.
// Transition « l'appel » : la pierre bleue se lève depuis le bas en portant le nom de la page appelée,
// puis se retire vers le haut ; aucune page ne s'ouvre sans être nommée. 0,6 s puis 0,7 s.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { initRole } from './role';
import { initMenu } from './menu';

const NOMS: Record<string, string> = {
  '': 'Accueil', matieres: 'Matières', cabinet: 'Cabinet', honoraires: 'Honoraires',
  'rendez-vous': 'Rendez-vous', mentions: 'Mentions légales',
};

let appelee = '';

export function setupMotion() {
  document.addEventListener('astro:before-preparation', (e) => {
    const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
    const seg = e.to.pathname.replace(base, '').split('/')[0] ?? '';
    appelee = NOMS[seg] ?? '';
  });

  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const label = c.querySelector<HTMLElement>('.curtain__label > span');
      if (label) label.textContent = appelee;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut })
        .fromTo(label, { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: ease.out }, 0.25);
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__label > span'), { yPercent: -110, duration: 0.35, ease: ease.inOut })
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.7, ease: ease.inOut }, 0.05)
      .set(c, { autoAlpha: 0 }),
  });

  initRole();
  initMenu();
}
