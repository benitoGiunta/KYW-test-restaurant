// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition « panneau » : un écran de points éteints descend par rangées sur la page (coupe franche, steps),
// puis se retire vers le bas sur la nouvelle, dont le mini-panneau s'allume ligne à ligne (CSS, base.css).
import { gsap } from 'gsap';
import { onPage, setTransition } from '../engine';

const RANGEES = 'steps(9)';

// Les titres de section encore sous la fenêtre attendent en « diodes éteintes », puis s'allument par rangées.
function allumerTitres() {
  if (!document.documentElement.classList.contains('motion')) return;
  const titres = [...document.querySelectorAll<HTMLElement>('main .ligne:not(.volet) h2')].filter((h) => h.getBoundingClientRect().top > innerHeight);
  if (!titres.length) return;
  const io = new IntersectionObserver((vues) => vues.forEach((v) => {
    if (!v.isIntersecting && v.boundingClientRect.top > 0) return;
    v.target.classList.replace('eteint', 'allume');
    io.unobserve(v.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  titres.forEach((h) => { h.classList.add('eteint'); io.observe(h); });
  return () => io.disconnect();
}

export function setupMotion() {
  onPage(allumerTitres);
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: RANGEES }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.5, ease: RANGEES })
      .set(c, { autoAlpha: 0 }),
  });
}
