// Signature : le rideau se lève comme une toque. À l'aller, le panneau noir monte du bas
// (clip-path), le nom apparaît et le liseré tricolore se trace de gauche à droite. Au retour,
// le panneau se lève comme le bord d'une toque : il monte et son bord inférieur, un liseré
// tricolore (site.css, .curtain__panel::after), balaie la page de bas en haut.
// Durées : 0,95 s à l'aller, 0,9 s au retour (motion.md, Timing). Mouvement réduit : fondu de l'engine.
import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

export function startRideau() {
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel');
      const nom = c.querySelector<HTMLElement>('.curtain__nom');
      const lis = c.querySelector<HTMLElement>('.curtain__lisere');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { yPercent: 0 })
        .fromTo(panel, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut }, 0)
        .fromTo(nom, { yPercent: 70, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.55, ease: ease.out }, 0.35)
        .fromTo(lis, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.6, ease: ease.out }, 0.35);
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel');
      return gsap.timeline()
        .to(panel, { yPercent: -100, duration: 0.9, ease: ease.inOut })
        .set(c, { autoAlpha: 0 });
    },
  });
}
