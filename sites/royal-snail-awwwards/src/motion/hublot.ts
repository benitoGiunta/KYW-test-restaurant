// Pilote du concept « le hublot » (patterns.md § 1). Une variable : le regard du visiteur (pointeur, ou vitesse de
// défilement au toucher) plus une dérive lente de repos. Elle est distribuée à chaque hublot visible :
//   - la vue (la photo derrière la vitre) glisse à l'opposé du regard, comme quand on se penche vers un hublot ;
//   - le reflet ambré de l'anneau tourne lentement (repos) et suit l'angle du regard.
// L'iris (signature) ouvre chaque hublot : avec l'intro de la page pour celui du haut, à l'entrée pour les autres.
// Tout passe par gsap.ticker ; hors écran, un hublot n'est pas calculé (IntersectionObserver) ; rien en mouvement réduit.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion, ease } from '../engine';
import { idle, startIdle } from './idle';

type H = { el: HTMLElement; img: HTMLElement | null; reflet: HTMLElement | null; phase: number };

export function startHublot() {
  startIdle();
  if (prefersReducedMotion()) return;

  const visibles = new Set<H>();
  const tick = () => {
    const t = idle.t;
    for (const h of visibles) {
      // Dérive de Lissajous (deux fréquences) : jamais immobile, quelques pixels.
      const dx = Math.sin(t * 0.23 + h.phase) * 1.6 - idle.x * 7;
      const dy = Math.cos(t * 0.17 + h.phase) * 1.2 - idle.y * 5;
      if (h.img) gsap.set(h.img, { xPercent: dx, yPercent: dy });
      if (h.reflet) gsap.set(h.reflet, { rotation: t * 14 + h.phase * 40 + idle.x * 50 });
    }
  };

  onPage(({ intro }) => {
    const liste: H[] = [...document.querySelectorAll<HTMLElement>('[data-hublot]')].map((el, i) => ({
      el,
      img: el.querySelector<HTMLElement>('.hublot__vue img'),
      reflet: el.querySelector<HTMLElement>('.hublot__reflet'),
      phase: i * 1.7,
    }));
    if (!liste.length) return;
    // La vue est un peu plus grande que la vitre pour que le glissement ne montre jamais de bord.
    liste.forEach((h) => h.img && gsap.set(h.img, { scale: 1.14 }));

    // Signature : l'iris. Le masque de l'opercule s'ouvre du centre (variable --iris, en %).
    liste.forEach((h) => {
      const iris = h.el.querySelector<HTMLElement>('.hublot__iris');
      if (!iris) return;
      const tl = gsap.timeline({ paused: true, onComplete: () => h.el.classList.add('is-ouvert') });
      tl.fromTo(iris, { '--iris': '0%' }, { '--iris': '72%', duration: 1.4, ease: ease.out }, 0);
      if (h.img) tl.fromTo(h.img, { scale: 1.3 }, { scale: 1.14, duration: 1.6, ease: ease.out }, 0);
      if (h.reflet) tl.fromTo(h.reflet, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: ease.soft }, 0.5);
      const enHaut = h.el.closest('.hero, .entete, .perdu, .histoire');
      if (enHaut && h.el.getBoundingClientRect().top < innerHeight) intro.add(() => tl.play(), 0.15);
      else gsap.timeline({ scrollTrigger: { trigger: h.el, start: 'top 85%', once: true, onEnter: () => tl.play() } });
    });

    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        const h = liste.find((x) => x.el === e.target);
        if (h) e.isIntersecting ? visibles.add(h) : visibles.delete(h);
      });
      if (visibles.size) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
    });
    liste.forEach((h) => io.observe(h.el));

    return () => { io.disconnect(); visibles.clear(); gsap.ticker.remove(tick); };
  });

  // Pied : l'escargot couronné tourne d'un demi-tour quand on arrive à table (scrub, désactivé en réduit).
  onPage(() => {
    const rond = document.querySelector<HTMLElement>('.rond--pied');
    if (!rond) return;
    gsap.fromTo(rond, { rotation: -120 }, { rotation: 0, ease: 'none', scrollTrigger: { trigger: '.pied', start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
  });
}
