// Transition « feuille tournée » : la feuille suivante du dossier, réglée, se pose en pivotant sur son coin,
// porte le nom de la page demandée, souligné au stylo ; puis elle se soulève et découvre la page.
// Reduced motion : le fondu court de l'engine (setTransition ne remplace que la version animée).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { matieres, avocats } from '../data/site';
import { tracer } from './trait';

const PAGES: Record<string, string> = {
  matieres: 'Matières', avocats: 'Avocats', honoraires: 'Honoraires', contact: 'Contact',
  'ouvrir-un-dossier': 'Nous écrire', mentions: 'Mentions légales',
};

/** Nom de la page d'après son adresse (clic, clavier et boutons précédent / suivant compris). */
function nomDe(url: URL): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [page, id] = url.pathname.slice(base.length).split('/').filter(Boolean);
  if (!page) return 'Le cabinet';
  if (id) return matieres.find((m) => m.id === id)?.nom ?? avocats.find((a) => a.id === id)?.nom ?? 'Le dossier';
  return PAGES[page] ?? 'Le dossier';
}

export function initFeuille() {
  document.addEventListener('astro:before-preparation', (ev) => {
    const l = document.querySelector<HTMLElement>('[data-curtain-label]');
    if (l) l.textContent = nomDe((ev as Event & { to: URL }).to);
  });

  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const trait = c.querySelector<SVGPathElement>('.curtain__trait path')!;
      const textes = c.querySelectorAll('.curtain__ref, .curtain__label');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(trait, { opacity: 0 })
        .set(textes, { autoAlpha: 0, y: 12 })
        .fromTo(panel, { yPercent: 104, rotation: 4, transformOrigin: '0% 100%' },
          { yPercent: 0, rotation: 0, duration: 0.7, ease: ease.inOut })
        .to(textes, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' }, '-=0.2')
        .add(tracer(trait, 0.45), '-=0.15');
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -104, rotation: -3, transformOrigin: '100% 0%', duration: 0.8, ease: ease.inOut }, 0.1)
      .set(c, { autoAlpha: 0 }),
  });
}
