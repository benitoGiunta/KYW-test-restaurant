// Motion globale : transition « le volet annonce la page » (rideau rouge du logo qui monte, le nom de la page
// destination en mégatype jaune, puis le volet se relève), module pilote du numéro et entrée de repos.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startNumero } from './numero';

const noms: [RegExp, string][] = [[/\/carte\/?$/, 'La carte'], [/\/a-propos\/?$/, 'La maison'], [/\/reservation\/?$/, 'Commander']];
const annonce = (path: string) => noms.find(([re]) => re.test(path))?.[1] ?? 'Phở Bo';

export function setupMotion() {
  document.addEventListener('astro:before-preparation', (e) => {
    const mot = document.querySelector('.curtain__mot');
    if (mot) mot.textContent = annonce((e as unknown as { to: URL }).to.pathname);
  });
  setTransition({
    leave: (c) => {
      const panel = c.querySelector('.curtain__panel'), mot = c.querySelector('.curtain__mot');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { yPercent: 102 }, { yPercent: 0, duration: 0.6, ease: ease.inOut }, 0)
        .fromTo(mot, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: ease.out }, 0.3);
    },
    enter: (c) => {
      const panel = c.querySelector('.curtain__panel'), mot = c.querySelector('.curtain__mot');
      return gsap.timeline()
        .to(mot, { yPercent: -60, autoAlpha: 0, duration: 0.35, ease: ease.soft }, 0)
        .to(panel, { yPercent: -102, duration: 0.7, ease: ease.inOut }, 0.1)
        .set(c, { autoAlpha: 0 });
    },
  });
  startIdle();
  startNumero();
}
