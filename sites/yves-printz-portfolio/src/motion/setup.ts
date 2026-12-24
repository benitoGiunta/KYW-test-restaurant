// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition : l'aplat de la page quittée tourne sur un centre à gauche (comme un cran de la roue) et couvre
// l'écran, puis repart en tournant vers le haut sur la nouvelle page.
import { gsap } from 'gsap';
import { setLoaderFormat, setTransition, ease } from '../engine';

const tonCourant = () => {
  const el = document.querySelector<HTMLElement>('main [data-ton]') ?? document.querySelector<HTMLElement>('.entete');
  const c = el ? getComputedStyle(el).backgroundColor : '';
  return c && c !== 'rgba(0, 0, 0, 0)' ? c : getComputedStyle(document.documentElement).getPropertyValue('--paille').trim() || '#F3D46B';
};

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { backgroundColor: tonCourant(), borderTop: '2px solid #1C1C1C', transformOrigin: '-40% 100%' })
        .fromTo(panel, { rotation: 70, yPercent: 0 }, { rotation: 0, duration: 0.8, ease: ease.inOut });
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .to(panel, { rotation: -70, duration: 0.85, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(panel, { clearProps: 'transform,backgroundColor,borderTop' });
    },
  });
}
