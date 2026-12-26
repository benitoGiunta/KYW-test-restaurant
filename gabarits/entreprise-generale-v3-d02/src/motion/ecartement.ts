// d02, écho de la signature sur les fiches de réalisation : la galerie arrive avec ses deux cadres emboîtés
// (le détail posé dans la vue d'ensemble, ou un tirage vide derrière la photo ou la séquence), qui s'écartent UNE fois.
// Tout passe par des propriétés personnalisées héritées (--e de 0 à 1 sur la section) : l'état final est l'état CSS
// par défaut (--e absent = 1), donc sans JS, en mouvement réduit ou après l'arrivée rien n'est déplacé ni masqué.
// Pas de propriété `translate` ni de transformation posée par GSAP sur les cadres (GSAP la replierait, voir ETAT.md).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ecartement(el: HTMLElement) {
  el.classList.add('est-visible');
  const grand = el.querySelector<HTMLElement>('[data-ecart="grand"]');
  const petit = el.querySelector<HTMLElement>('[data-ecart="petit"]');
  let fait = false;
  const mesurer = () => {
    if (fait || !grand || !petit) return;
    // Mesure sans la transformation en cours : on la neutralise le temps de lire les boîtes.
    petit.style.transform = 'none';
    const g = grand.getBoundingClientRect();
    const p = petit.getBoundingClientRect();
    petit.style.transform = '';
    const s = Math.min(1, (0.58 * g.width) / Math.max(p.width, 1));
    petit.style.setProperty('--dx', `${g.left + g.width / 2 - (p.left + p.width / 2)}px`);
    petit.style.setProperty('--dy', `${g.top + g.height / 2 - (p.top + p.height / 2)}px`);
    petit.style.setProperty('--r', String(1 - s));
  };
  mesurer();
  gsap.set(el, { '--e': 0 });
  addEventListener('resize', mesurer, { passive: true });
  gsap.to(el, {
    '--e': 1,
    duration: 1.1,
    ease: 'power3.inOut',
    scrollTrigger: { trigger: el, start: 'top 62%', once: true },
    onComplete: () => { fait = true; removeEventListener('resize', mesurer); },
  });
  ScrollTrigger.refresh();
}
