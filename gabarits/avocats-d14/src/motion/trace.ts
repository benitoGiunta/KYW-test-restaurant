// Le tracé au défilement : la route d'un chemin à nœuds (et la route des deux cas) se dessine pendant qu'on la lit,
// et chaque nœud corail s'allume quand le trait l'atteint. Scrub sur la hauteur du chemin (150vh au plus).
// Sans JS ou en mouvement réduit : --p reste à 1 (route pleine, nœuds allumés), rien n'est masqué.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';

onPage(() => {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>('.chemin, .cas__route').forEach((el) => {
    const noeuds = [...el.querySelectorAll<HTMLElement>(':scope > .noeud')];
    let seuils: number[] = [];
    const mesurer = () => {
      const enLigne = getComputedStyle(el).gridAutoFlow.startsWith('column');
      seuils = noeuds.map((n) => (enLigne ? n.offsetLeft / el.offsetWidth : n.offsetTop / el.offsetHeight));
    };
    const allumer = (p: number) => noeuds.forEach((n, k) => n.classList.toggle('is-atteint', p >= seuils[k] - 0.001));
    el.classList.add('is-trace');
    gsap.fromTo(el, { '--p': 0 }, {
      '--p': 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top 78%',
        end: () => `+=${Math.min(Math.max(el.offsetHeight * 0.8, innerHeight * 0.35), innerHeight * 1.5)}`,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onRefresh: (st) => { mesurer(); allumer(st.progress); },
        onUpdate: (st) => allumer(st.progress),
      },
    });
  });
});
