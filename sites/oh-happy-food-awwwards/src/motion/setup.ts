// Mouvement global d'Oh Happy Food : appelé une fois par start(setupMotion) dans Base.astro.
// Transition « on débarrasse, on ressert » : une assiette sombre s'ouvre en cercle depuis le point
// de clic et couvre la page (la pastille de la marque y tourne d'un demi-tour), puis se referme en
// cercle vers le centre sur la nouvelle page. 0,8 s par sens.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';
import { startCercle } from './cercle';
import { initMenu } from './menu';
import { initBoutons } from './boutons';

const clic = { x: 50, y: 50 };

export function setupMotion() {
  addEventListener('pointerdown', (e) => {
    clic.x = (e.clientX / innerWidth) * 100;
    clic.y = (e.clientY / innerHeight) * 100;
  }, { passive: true });
  addEventListener('keydown', () => { clic.x = 50; clic.y = 50; }, { passive: true });

  setTransition({
    leave: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const pastille = c.querySelector('.curtain__pastille');
      const at = `at ${clic.x}% ${clic.y}%`;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panneau, { yPercent: 0 })
        .fromTo(panneau, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(150% ${at})`, duration: 0.8, ease: ease.inOut }, 0)
        .fromTo(pastille, { autoAlpha: 0, scale: 0.4, rotation: -180 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.6, ease: ease.out }, 0.25);
    },
    enter: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const pastille = c.querySelector('.curtain__pastille');
      return gsap.timeline()
        .to(pastille, { rotation: 180, scale: 0.4, autoAlpha: 0, duration: 0.5, ease: ease.inOut }, 0)
        .to(panneau, { clipPath: 'circle(0% at 50% 50%)', duration: 0.8, ease: ease.inOut }, 0.05)
        .set(c, { autoAlpha: 0 });
    },
  });
  startCercle();
  initMenu();
  initBoutons();
}
