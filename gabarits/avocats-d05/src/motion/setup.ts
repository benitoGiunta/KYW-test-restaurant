// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition : une feuille calcaire glisse sur la page, le tampon du cabinet y est frappé, la feuille se retire.
import { gsap } from 'gsap';
import { setLoaderFormat, setTransition, ease } from '../engine';
import { imprimer } from './signature';

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel');
      const t = c.querySelector('.curtain__tampon .tampon__encre');
      const tl = gsap.timeline().set(c, { autoAlpha: 1 })
        .fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: ease.inOut });
      if (t) tl.add(imprimer(t, 0, 0), 0.32);
      return tl;
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.6, ease: ease.inOut, delay: 0.05 })
      .set(c.querySelector('.curtain__tampon .tampon__encre'), { autoAlpha: 0 })
      .set(c, { autoAlpha: 0 }),
  });
}
