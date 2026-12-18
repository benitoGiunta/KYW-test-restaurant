// Motion globale du D'Arville « La Balade » : verbe cheminer, tout avance à la verticale.
// Rideau vert qui monte (un pas en avant) et porte le nom de la station d'arrivée,
// module pilote du sentier, entrée de repos, menu du téléphone.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startSentier } from './sentier';
import { startMenu } from './menu';

const station = (p: string) =>
  /carte\/?$/.test(p) ? 'La carte' : /histoire\/?$/.test(p) ? 'L’histoire' : /reservation\/?$/.test(p) ? 'À table' : /awwwards\/?$|^\/$/.test(p) ? 'La porte' : 'Le sentier';

export function setupMotion() {
  document.addEventListener('astro:before-preparation', (e) => {
    const d = document.querySelector('[data-dest]');
    const to = (e as Event & { to?: URL }).to;
    if (d && to) d.textContent = station(to.pathname);
  });
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 101 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }, 0)
      .fromTo(c.querySelector('.curtain__dest'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: ease.out }, 0.35),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__dest'), { yPercent: -60, autoAlpha: 0, duration: 0.4, ease: ease.soft }, 0)
      .to(c.querySelector('.curtain__panel'), { yPercent: -101, duration: 0.85, ease: ease.inOut }, 0.1)
      .set(c, { autoAlpha: 0 }),
  });
  startIdle();
  startSentier();
  startMenu();
}
