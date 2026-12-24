// Module pilote du concept « le trait qui se lève ».
// Une seule variable, --b (0 : trait absent, 1 : mot couvert), distribuée à tout ce qui porte le concept :
//   [data-trait]  mot caviardé à l'encre puis découvert sur sa bande orange (intro ou entrée à l'écran)
//   .fin          nom du pied, couvert d'orange, qui se découvre en arrivant en fin de page (scrub)
//   .traits a     la bande orange de la ligne de matière entre du côté où arrive le pointeur (--o)
// Aucun code DOM au niveau module : tout passe par onPage(), nettoyages rendus.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, isTouch, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const COUVRE = 0.4; // le trait couvre le mot
const TIENT = 0.15; // il reste posé
const LEVE = 0.9; // levée du trait (DESIGN.md, Mouvement)

/** Couvre puis découvre : l'encre entre par la gauche, se retire vers la droite. */
export function lever(el: HTMLElement) {
  return gsap.timeline()
    .set(el, { '--o': '0%' })
    .fromTo(el, { '--b': 0 }, { '--b': 1, duration: COUVRE, ease: ease.inOut })
    .set(el, { '--o': '100%' }, COUVRE + TIENT)
    .to(el, { '--b': 0, duration: LEVE, ease: ease.inOut }, COUVRE + TIENT);
}

/** État de repos : immobilité décidée (DESIGN.md, Mouvement : public en situation de stress).
 *  Point d'entrée gardé pour que le pilote reste la seule source de mouvement. */
export function startIdle() {
  return () => {};
}

export function setupTrait() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const offs: (() => void)[] = [startIdle()];

    // 1. Mots caviardés : celui du premier écran joue avec l'intro, les autres à leur entrée.
    document.querySelectorAll<HTMLElement>('[data-trait]').forEach((el) => {
      const haut = el.getBoundingClientRect().top < innerHeight * 0.85;
      if (haut) intro.add(lever(el), 0.25);
      else {
        const tl = lever(el).pause();
        ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => tl.play() });
      }
    });

    // 2. Le nom du pied se découvre en fin de page (une seule horloge : ScrollTrigger sur le ticker).
    const fin = document.querySelector<HTMLElement>('footer.pied .fin');
    if (fin) {
      gsap.set(fin, { '--o': '100%' });
      gsap.fromTo(fin, { '--b': 1 }, {
        '--b': 0, ease: 'none',
        scrollTrigger: { trigger: fin, start: 'top bottom', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
      });
    }

    // 3. Influence du pointeur : la bande de la ligne de matière part du côté d'entrée.
    if (!isTouch()) {
      document.querySelectorAll<HTMLElement>('.traits a').forEach((a) => {
        const cote = (e: PointerEvent) => {
          const r = a.getBoundingClientRect();
          a.style.setProperty('--o', e.clientX - r.left < r.width / 2 ? '0%' : '100%');
        };
        a.addEventListener('pointerenter', cote);
        a.addEventListener('pointerleave', cote);
        offs.push(() => { a.removeEventListener('pointerenter', cote); a.removeEventListener('pointerleave', cote); });
      });
    }
    return () => offs.forEach((f) => f());
  });
}
