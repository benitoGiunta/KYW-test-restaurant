// Mouvement du site, appelé une fois par l'adaptateur (engine/astro.ts) avant la première page.
// Pas de loader (décision de la Concept Card : un restaurant, l'action en 3 s prime) ; pas de GL.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { setupService } from './service';
import { setupMenu } from './menu';

// Transition de page : le relais. L'ambre de midi passe de gauche à droite, la nuit du soir le suit et le couvre ;
// à l'arrivée la nuit se retire vers la droite, puis l'ambre, dans le sens de la frise. 0,75 s par sens.
const panneaux = (c: HTMLElement) => [c.querySelector('.curtain__panel--a'), c.querySelector('.curtain__panel--b')];
const relais = {
  leave: (c: HTMLElement) => {
    const [a, b] = panneaux(c);
    return gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(a, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: ease.inOut }, 0)
      .fromTo(b, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: ease.inOut }, 0.2);
  },
  enter: (c: HTMLElement) => {
    const [a, b] = panneaux(c);
    return gsap.timeline()
      .to(b, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.55, ease: ease.inOut }, 0)
      .to(a, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.55, ease: ease.inOut }, 0.2)
      .set(c, { autoAlpha: 0 });
  },
};

export function setupMotion() {
  setTransition(relais);
  setupService();
  setupMenu();
}
