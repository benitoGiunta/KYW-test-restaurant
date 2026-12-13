// Mouvement global, appelé une fois par start(setupMotion) : transition « coup de poinçon »,
// entrée de repos, pilote du registre (boucles), menu du téléphone.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startRegistre } from './registre';
import { startMenu } from './menu';

export function setupMotion() {
  // Départ : le rideau sang de bœuf s'ouvre en disque depuis le point de clic (le poinçon frappe là).
  // Arrivée : un trou se perce au centre du rideau et s'agrandit jusqu'à découvrir la page.
  const clic = { x: 50, y: 50 };
  addEventListener('pointerdown', (e) => { clic.x = (e.clientX / innerWidth) * 100; clic.y = (e.clientY / innerHeight) * 100; }, { passive: true });
  const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel')!;
  setTransition({
    leave: (c) => {
      const p = panneau(c);
      gsap.set(p, { clearProps: 'maskImage,webkitMaskImage', '--trou': 0 });
      return gsap.timeline().set(c, { autoAlpha: 1 })
        .fromTo(p, { clipPath: `circle(0% at ${clic.x}% ${clic.y}%)` }, { clipPath: `circle(150% at ${clic.x}% ${clic.y}%)`, duration: 0.8, ease: ease.inOut });
    },
    enter: (c) => {
      const p = panneau(c);
      gsap.set(p, { clipPath: 'none' });
      c.classList.add('is-perce');
      return gsap.timeline({ onComplete: () => c.classList.remove('is-perce') })
        .fromTo(p, { '--trou': 0 }, { '--trou': 1, duration: 0.85, ease: ease.inOut })
        .set(c, { autoAlpha: 0 });
    },
  });
  startIdle();
  startRegistre();
  startMenu();
}
