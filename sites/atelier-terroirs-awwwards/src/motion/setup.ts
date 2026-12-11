// Mouvement global de L'Atelier Terroirs « Sel & Poivre ». Appelé une fois par l'adaptateur (start).
// Transition « une pincée » : le rideau Poivre s'ouvre en cercle depuis le point de clic (0,7 s), puis se referme
// vers le bas, là où tombent les grains (0,8 s). Pilote du moulin, repos, menu mobile, détails de section.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setTransition, ease, onPage, prefersReducedMotion } from '../engine';
import { startIdle, startMoulin } from './moulin';
import { startMenu } from './menu';

gsap.registerPlugin(ScrollTrigger);

const clic = { x: 50, y: 50 };

export function setupMotion() {
  addEventListener('pointerdown', (e) => { clic.x = (e.clientX / innerWidth) * 100; clic.y = (e.clientY / innerHeight) * 100; }, { passive: true });
  const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel')!;
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panneau(c), { clipPath: `circle(0% at ${clic.x}% ${clic.y}%)` }, { clipPath: `circle(150% at ${clic.x}% ${clic.y}%)`, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(panneau(c), { clipPath: 'circle(0% at 50% 100%)', duration: 0.8, ease: ease.inOut }, 0.05)
      .set(c, { autoAlpha: 0 })
      .set(panneau(c), { clearProps: 'clipPath' }),
  });
  startIdle();
  startMoulin();
  startMenu();
  startDetails();
}

// Détails qui suivent le verbe : la frise des horaires se remplit comme une mesure, l'esperluette du pied fait un tour.
function startDetails() {
  if (prefersReducedMotion()) return;
  onPage(() => {
    const barres = document.querySelectorAll('.frise__barre');
    if (barres.length) {
      gsap.from(barres, {
        scaleX: 0, transformOrigin: '0% 50%', duration: 1.2, ease: ease.out, stagger: 0.06,
        scrollTrigger: { trigger: '.frise', start: 'top 85%', once: true },
      });
    }
    const et = document.querySelector('.pied__mot span');
    if (et) {
      gsap.fromTo(et, { rotation: -360 }, {
        rotation: 0, ease: 'none',
        scrollTrigger: { trigger: '.pied', start: 'top bottom', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
      });
    }
  });
}
