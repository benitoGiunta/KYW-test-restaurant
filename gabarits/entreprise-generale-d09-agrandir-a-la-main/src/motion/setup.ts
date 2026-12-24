// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Verbe : emboîter. Le loader empile quatre blocs ; la transition de page monte quatre bandes aux couleurs des volumes.
import { gsap } from 'gsap';
import { setLoaderFormat, setLoaderExit, setTransition, ease, prefersReducedMotion } from '../engine';

const couleurs = ['var(--c-annexe)', 'var(--c-garage)', 'var(--c-carport)', 'var(--c-terrasse)'];

function bandes(rideau: HTMLElement) {
  let b = rideau.querySelectorAll<HTMLElement>('.curtain__bande');
  if (!b.length) {
    rideau.querySelector<HTMLElement>('.curtain__panel')?.style.setProperty('display', 'none');
    couleurs.forEach((c, i) => {
      const d = document.createElement('div');
      d.className = 'curtain__bande';
      d.style.left = `${i * 25}%`;
      d.style.background = c;
      rideau.append(d);
    });
    b = rideau.querySelectorAll<HTMLElement>('.curtain__bande');
  }
  return b;
}

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  if (prefersReducedMotion()) return;

  // Loader : les blocs tombent l'un après l'autre et s'emboîtent, puis s'en vont vers le haut avec le voile.
  const blocs = document.querySelectorAll('#loader .loader__blocs i');
  gsap.from(blocs, { yPercent: -160, duration: 0.35, ease: 'back.out(1.6)', stagger: 0.06 });
  setLoaderExit((root) => gsap.timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -120, duration: 0.3, ease: ease.inOut, stagger: 0.03 })
    .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.45, ease: ease.inOut }, '-=0.2'));

  // Transition : quatre bandes montent en escalier (comme on empile les blocs), puis repartent vers le haut.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(bandes(c), { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: ease.inOut, stagger: 0.06 }),
    enter: (c) => gsap.timeline()
      .to(bandes(c), { yPercent: -100, duration: 0.6, ease: ease.inOut, stagger: 0.06 })
      .set(c, { autoAlpha: 0 }),
  });
}
