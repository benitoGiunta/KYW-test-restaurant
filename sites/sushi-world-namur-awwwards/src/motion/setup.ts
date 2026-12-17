// Mouvement du site « Huit pièces ». Appelé une fois par start(setupMotion) depuis Base.astro.
// Transition : le rideau fuchsia tombe en huit tranches échelonnées (le couteau passe), puis remonte de même.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setTransition, onScroll, onPage, ease, prefersReducedMotion } from '../engine';
import { startIdle } from './idle';
import { startHuit } from './huit';
import { startMenu, fermerMenu } from './menu';

const tranches = (c: HTMLElement) => c.querySelectorAll('.curtain__tranche');

export function setupMotion() {
  setTransition({
    leave: (c) => {
      fermerMenu();
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(tranches(c), { yPercent: 101 }, { yPercent: 0, duration: 0.6, stagger: 0.035, ease: ease.inOut });
    },
    enter: (c) => gsap.timeline()
      .to(tranches(c), { yPercent: -101, duration: 0.65, stagger: 0.035, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  // En-tête : s'efface en descendant, revient en remontant (classe rendue à chaque page).
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 200 && y > last);
    last = y;
  });
  onPage(() => { document.documentElement.classList.remove('frame-away'); last = 0; });

  startIdle();
  startHuit();
  startMenu();

  // Les huit pièces posées une à une (bandeau de l'accueil, 404) : même verbe, à l'entrée dans l'écran.
  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>('[data-pieces]').forEach((rang) => {
      gsap.from(rang.children, {
        scale: 0.4, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: ease.soft,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rang, start: 'top 90%', once: true },
      });
    });
    ScrollTrigger.refresh();
  });
}
