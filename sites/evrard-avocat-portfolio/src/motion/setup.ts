// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition « panneau » : un écran de points éteints descend par rangées sur la page (coupe franche, steps),
// puis se retire vers le bas sur la nouvelle, dont le mini-panneau s'allume ligne à ligne (CSS, base.css).
import { gsap } from 'gsap';
import { onPage, setTransition } from '../engine';

const RANGEES = 'steps(9)';

// Voyants des parcours en étapes : allumés l'un après l'autre, jamais éteints ensuite.
function allumerEtapes() {
  const etapes = [...document.querySelectorAll<HTMLElement>('[data-etapes] > li')];
  if (!etapes.length) return;
  let rang = 0;
  const io = new IntersectionObserver((vues) => {
    vues.filter((v) => v.isIntersecting).forEach((v) => {
      (v.target as HTMLElement).style.setProperty('--retard', `${rang++ * 0.18}s`);
      v.target.classList.add('allume');
      io.unobserve(v.target);
    });
    rang = 0;
  }, { rootMargin: '0px 0px -12% 0px' });
  etapes.forEach((e) => io.observe(e));
  return () => io.disconnect();
}

export function setupMotion() {
  onPage(allumerEtapes);
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: RANGEES }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.5, ease: RANGEES })
      .set(c, { autoAlpha: 0 }),
  });
}
