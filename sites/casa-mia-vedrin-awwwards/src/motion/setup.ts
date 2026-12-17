// Mouvement de Casa Mia, verbe « dresser » (poser à plat, du haut vers le bas, ease.out / ease.inOut, rien ne rebondit).
// Transition : on dresse la table. La nappe à carreaux descend, le mur brique la suit et couvre la page (0,8 s) ;
// à l'arrivée, le brique continue vers le bas et la nappe le suit, en découvrant la nouvelle page (0,9 s).
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { startIdle } from './idle';
import { startNappe } from './nappe';
import { setupMenu } from './menu';
import { setupApercu } from './apercu';

export function setupMotion() {
  const brique = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel')!;
  const nappe = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__nappe')!;
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 })
      .fromTo(nappe(c), { yPercent: -101 }, { yPercent: 0, duration: 0.65, ease: ease.inOut }, 0)
      .fromTo(brique(c), { yPercent: -101 }, { yPercent: 0, duration: 0.65, ease: ease.inOut }, 0.15),
    enter: (c) => gsap.timeline()
      .to(brique(c), { yPercent: 101, duration: 0.7, ease: ease.inOut }, 0)
      .to(nappe(c), { yPercent: 101, duration: 0.7, ease: ease.inOut }, 0.15)
      .set(c, { autoAlpha: 0 }),
  });
  startIdle();
  startNappe();
  setupMenu();
  setupApercu();
}
