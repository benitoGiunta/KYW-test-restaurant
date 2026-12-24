// Motion globale du site : les transitions « deux battants ».
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { setTransition } from '../engine';

gsap.registerPlugin(CustomEase);
// La courbe unique du gabarit : cubic-bezier(.2, .8, .2, 1).
const COURBE = CustomEase.create('couture', 'M0,0 C0.2,0.8 0.2,1 1,1');

type Dest = 'particulier' | 'entreprise' | 'autre';
let dest: Dest = 'autre';

/** Deux battants dans le rideau : craie depuis la gauche, bordeaux depuis la droite. Vers un parcours, seul son
 *  battant ferme toute la largeur ; ailleurs, les deux se rejoignent sur la couture. */
function battants(c: HTMLElement) {
  let g = c.querySelector<HTMLElement>('.curtain__battant--g');
  let d = c.querySelector<HTMLElement>('.curtain__battant--d');
  if (!g || !d) {
    g = document.createElement('div'); g.className = 'curtain__battant curtain__battant--g';
    d = document.createElement('div'); d.className = 'curtain__battant curtain__battant--d';
    c.append(g, d);
  }
  return { g, d };
}

export function setupMotion() {
  document.addEventListener('astro:before-preparation', (e) => {
    const p = (e as Event & { to: URL }).to.pathname;
    dest = /\/particuliers\/?$/.test(p) ? 'particulier' : /\/entreprises\/?$/.test(p) ? 'entreprise' : 'autre';
  });
  setTransition({
    leave: (c) => {
      const { g, d } = battants(c);
      const pg = dest === 'particulier' ? 100 : dest === 'entreprise' ? 0 : 50;
      const tl = gsap.timeline()
        .set(c.querySelector('.curtain__panel'), { autoAlpha: 0 })
        .set(g, { width: `${pg}%`, xPercent: -100 })
        .set(d, { width: `${100 - pg}%`, xPercent: 100 })
        .set(c, { autoAlpha: 1 });
      return tl.to([g, d], { xPercent: 0, duration: 0.6, ease: COURBE });
    },
    enter: (c) => {
      const { g, d } = battants(c);
      return gsap.timeline()
        .to(g, { xPercent: -100, duration: 0.7, ease: COURBE }, 0.05)
        .to(d, { xPercent: 100, duration: 0.7, ease: COURBE }, 0.05)
        .set(c, { autoAlpha: 0 })
        .set(c.querySelector('.curtain__panel'), { autoAlpha: 1 });
    },
  });
}
