// Transition de page dérivée du verbe « feuilleter » : un intercalaire vert monte sur la page, son
// onglet porte le nom de la page demandée (décalé comme dans la farde), puis il passe au-dessus et
// découvre la nouvelle page. 0,35 s à l'aller, 0,4 s au retour (0,75 s au total, revue 1).
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

const PAGES: Record<string, [string, number]> = {
  '': ['Accueil', 0],
  matieres: ['Matières', 1],
  cabinet: ['Le cabinet', 2],
  honoraires: ['Honoraires', 3],
  'rendez-vous': ['Rendez-vous', 4],
  mentions: ['Mentions légales', 5],
};

let cible: [string, number] = ['', 0];

function nommer(url: URL) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const reste = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
  const cle = reste.split('/').filter(Boolean)[0] ?? '';
  cible = PAGES[cle] ?? ['Page', 0];
}

export function startTransition() {
  // L'adaptateur appelle leave() après les écouteurs : le nom est posé avant le départ.
  document.addEventListener('astro:before-preparation', (e) => nommer((e as unknown as { to: URL }).to));
  setTransition({
    leave: (c) => {
      const panneau = c.querySelector<HTMLElement>('.curtain__panel')!;
      const onglet = c.querySelector<HTMLElement>('.curtain__onglet');
      const titre = c.querySelector<HTMLElement>('.curtain__titre');
      if (onglet) { onglet.textContent = cible[0]; onglet.style.setProperty('--i', String(cible[1])); }
      if (titre) titre.textContent = cible[0];
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panneau, { yPercent: 106 }, { yPercent: 0, duration: 0.35, ease: ease.inOut }, 0)
        .fromTo(titre, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.25, ease: ease.out }, 0.1);
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -106, duration: 0.4, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}
