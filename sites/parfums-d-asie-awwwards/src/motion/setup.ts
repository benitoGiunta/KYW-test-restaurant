// Mouvement global, appelé une fois par l'adaptateur (start(setupMotion)).
// Concept « le numéro » : pilote (odomètre du hero + repos), menu mobile, rideau du bon (transition).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startNumero, numero } from './numero';
import { startMenu } from './menu';

// Chaque page a son numéro, tiré des vraies données : 116 plats, n° 11 rue Patenier, indicatif 081.
const NUMEROS: Record<string, string> = { carte: '116', 'a-propos': '11', reservation: '081' };
const numeroDe = (url: URL) => {
  const seg = url.pathname.replace(import.meta.env.BASE_URL, '').split('/').filter(Boolean)[0];
  return seg ? NUMEROS[seg] ?? '404' : numero.n;
};

export function setupMotion() {
  startNumero();
  startMenu();

  document.addEventListener('astro:before-preparation', (e) => {
    const n = document.querySelector('#curtain .curtain__num');
    if (n) n.textContent = numeroDe((e as unknown as { to: URL }).to);
  });

  // Le bon sort de l'imprimante : panneau fuchsia qui monte (clip-path), le numéro de la page visée roule dessous,
  // puis le bon se détache vers le haut. 0,85 s à l'aller, 0,9 s au retour.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: ease.inOut })
      .fromTo(c.querySelector('.curtain__num'), { yPercent: 105 }, { yPercent: 0, duration: 0.55, ease: ease.out }, 0.3),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__num'), { yPercent: -105, duration: 0.4, ease: ease.inOut })
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: ease.inOut }, 0.1)
      .set(c, { autoAlpha: 0 }),
  });
}
